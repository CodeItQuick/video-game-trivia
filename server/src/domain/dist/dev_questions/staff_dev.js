"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffDevQuestions = [
    {
        question: 'What is the primary responsibility of a staff engineer in cross-team architecture decisions?',
        a: 'To enforce strict architectural standards',
        b: 'To delegate decisions to senior engineers',
        c: 'To facilitate consensus while ensuring technical alignment across teams',
        d: 'To make all final technical decisions',
        mmr: 350,
        tags: ["leadership", "architecture", "collaboration"]
    },
    {
        question: 'How should technical debt be prioritized at the organizational level?',
        a: 'Always fix it immediately',
        b: 'Ignore it until it causes problems',
        c: 'Balance against business value and risk using metrics and stakeholder input',
        d: 'Let individual teams decide independently',
        mmr: 360,
        tags: ["technical-debt", "strategy", "prioritization"]
    },
    {
        question: 'What is the most effective approach to influencing technical direction without direct authority?',
        a: 'Escalate to management for enforcement',
        b: 'Create detailed documentation and mandate compliance',
        c: 'Build consensus through data, prototypes, and collaborative problem-solving',
        d: 'Wait for others to ask for guidance',
        mmr: 370,
        tags: ["influence", "leadership", "strategy"]
    },
    {
        question: 'How should you approach scaling architectural decisions across multiple autonomous teams?',
        a: 'Mandate a single approach for all teams',
        b: 'Let each team choose their own path',
        c: 'Define principles and guardrails while allowing team-specific implementations',
        d: 'Create a central architecture team to control decisions',
        mmr: 380,
        tags: ["architecture", "scaling", "autonomy"]
    },
    {
        question: 'What is the key consideration when evaluating build vs buy decisions at scale?',
        a: 'Always build for maximum control',
        b: 'Always buy to reduce time to market',
        c: 'Assess total cost of ownership, strategic differentiation, and organizational capability',
        d: 'Choose based on current team preferences',
        mmr: 365,
        tags: ["strategy", "build-vs-buy", "economics"]
    },
    {
        question: 'How should you handle conflicting technical opinions between senior engineers on different teams?',
        a: 'Side with the more experienced engineer',
        b: 'Let them debate until consensus emerges',
        c: 'Facilitate structured decision-making with clear criteria and stakeholder alignment',
        d: 'Make an executive decision to end the conflict',
        mmr: 355,
        tags: ["conflict-resolution", "leadership", "collaboration"]
    },
    {
        question: 'What is the most important factor when designing for systems at extreme scale?',
        a: 'Using the latest technologies',
        b: 'Optimizing for peak performance',
        c: 'Planning for graceful degradation and operational simplicity',
        d: 'Minimizing costs above all else',
        mmr: 375,
        tags: ["scalability", "reliability", "operations"]
    },
    {
        question: 'How should architectural standards be established in a growing organization?',
        a: 'Copy standards from successful companies',
        b: 'Have the CTO define them top-down',
        c: 'Evolve them iteratively with input from practitioners and clear rationale',
        d: 'Avoid standards to maintain flexibility',
        mmr: 365,
        tags: ["standards", "governance", "culture"]
    },
    {
        question: 'What is the primary goal of technical strategy?',
        a: 'To predict future technology trends',
        b: 'To minimize technical risk',
        c: 'To align technical capabilities with business objectives over time',
        d: 'To standardize on a technology stack',
        mmr: 380,
        tags: ["strategy", "alignment", "planning"]
    },
    {
        question: 'How should you mentor senior engineers to develop strategic thinking?',
        a: 'Give them strategy documents to read',
        b: 'Include them in executive meetings',
        c: 'Guide them through real strategic decisions with increasing responsibility',
        d: 'Send them to leadership training',
        mmr: 360,
        tags: ["mentorship", "leadership-development", "growth"]
    },
    {
        question: 'What is the best approach to introducing major architectural changes?',
        a: 'Announce the change and set a deadline',
        b: 'Prototype in secret then unveil',
        c: 'Build coalition through incremental demonstrations and feedback loops',
        d: 'Wait for perfect consensus before starting',
        mmr: 370,
        tags: ["change-management", "architecture", "influence"]
    },
    {
        question: 'How should platform teams balance feature requests from multiple product teams?',
        a: 'First come first served',
        b: 'Work only on what leadership prioritizes',
        c: 'Optimize for maximum leverage and strategic platform evolution',
        d: 'Let product teams vote on priorities',
        mmr: 365,
        tags: ["platform", "prioritization", "strategy"]
    },
    {
        question: 'What is the key to maintaining system quality as an organization scales?',
        a: 'Strict code review processes',
        b: 'Hiring only senior engineers',
        c: 'Designing systems and processes that make the right thing easy',
        d: 'Comprehensive testing requirements',
        mmr: 375,
        tags: ["quality", "scaling", "systems-thinking"]
    },
    {
        question: 'How should you approach modernizing legacy systems with business dependencies?',
        a: 'Rewrite everything at once',
        b: 'Maintain legacy forever',
        c: 'Incremental migration with clear business value at each step',
        d: 'Freeze features until modernization completes',
        mmr: 370,
        tags: ["legacy", "migration", "strategy"]
    },
    {
        question: 'What is the most critical aspect of incident response at scale?',
        a: 'Fast detection',
        b: 'Quick fixes',
        c: 'Coordinated communication and learning from failures',
        d: 'Assigning blame appropriately',
        mmr: 360,
        tags: ["incidents", "reliability", "culture"]
    },
    {
        question: 'How should technical vision be communicated across an organization?',
        a: 'Through detailed specifications',
        b: 'In quarterly planning meetings',
        c: 'Through stories, demos, and incremental wins that build momentum',
        d: 'Via email from leadership',
        mmr: 365,
        tags: ["communication", "vision", "influence"]
    },
    {
        question: 'What is the primary challenge in designing multi-region active-active systems?',
        a: 'Network latency',
        b: 'Cost management',
        c: 'Data consistency and conflict resolution across regions',
        d: 'Deployment complexity',
        mmr: 385,
        tags: ["distributed-systems", "multi-region", "consistency"]
    },
    {
        question: 'How should you evaluate whether to consolidate or maintain diverse technology stacks?',
        a: 'Always consolidate for efficiency',
        b: 'Always maintain diversity for flexibility',
        c: 'Assess cognitive load, operational complexity, and strategic value',
        d: 'Follow industry best practices',
        mmr: 370,
        tags: ["technology-strategy", "complexity", "tradeoffs"]
    },
    {
        question: 'What is the most effective way to build engineering culture?',
        a: 'Write values documents',
        b: 'Hire for culture fit',
        c: 'Model desired behaviors and reinforce through systems and practices',
        d: 'Run team building activities',
        mmr: 365,
        tags: ["culture", "leadership", "systems-thinking"]
    },
    {
        question: 'How should performance optimization be approached at the system level?',
        a: 'Optimize everything equally',
        b: 'Focus on the slowest component',
        c: 'Identify bottlenecks through data and optimize for business impact',
        d: 'Wait for user complaints',
        mmr: 360,
        tags: ["performance", "optimization", "data-driven"]
    },
    {
        question: 'What is the key consideration when establishing SLOs for critical services?',
        a: 'Set them as high as possible',
        b: 'Match competitor standards',
        c: 'Balance customer expectations, cost, and organizational capability',
        d: 'Let operations teams decide',
        mmr: 370,
        tags: ["slo", "reliability", "tradeoffs"]
    },
    {
        question: 'How should cross-functional collaboration be structured for major initiatives?',
        a: 'Keep teams separate with clear handoffs',
        b: 'Merge everyone into one team',
        c: 'Create shared ownership with clear interfaces and communication patterns',
        d: 'Have weekly status meetings',
        mmr: 360,
        tags: ["collaboration", "organization", "structure"]
    },
    {
        question: 'What is the most important factor in API design for platform services?',
        a: 'Performance',
        b: 'Feature completeness',
        c: 'Long-term evolvability and backward compatibility',
        d: 'Implementation simplicity',
        mmr: 365,
        tags: ["api-design", "platform", "evolution"]
    },
    {
        question: 'How should you approach capacity planning for unpredictable growth?',
        a: 'Over-provision significantly',
        b: 'Scale reactively when needed',
        c: 'Design for elasticity with monitoring and automated scaling',
        d: 'Use historical data only',
        mmr: 370,
        tags: ["capacity-planning", "scalability", "operations"]
    },
    {
        question: 'What is the primary consideration when choosing between SQL and NoSQL at scale?',
        a: 'SQL is always more reliable',
        b: 'NoSQL is always faster',
        c: 'Access patterns, consistency requirements, and operational expertise',
        d: 'Current team familiarity',
        mmr: 365,
        tags: ["database", "architecture", "tradeoffs"]
    },
    {
        question: 'How should technical debt be communicated to non-technical stakeholders?',
        a: 'Use technical jargon to establish credibility',
        b: 'Avoid mentioning it to prevent concern',
        c: 'Frame in terms of business risk, velocity impact, and opportunity cost',
        d: 'Request arbitrary percentage of sprint capacity',
        mmr: 360,
        tags: ["communication", "technical-debt", "stakeholders"]
    },
    {
        question: 'What is the best approach to fostering innovation in established organizations?',
        a: 'Mandate innovation time',
        b: 'Create separate innovation teams',
        c: 'Reduce friction for experimentation and celebrate learning from failures',
        d: 'Run hackathons regularly',
        mmr: 365,
        tags: ["innovation", "culture", "experimentation"]
    },
    {
        question: 'How should you handle vendor lock-in concerns?',
        a: 'Avoid all proprietary services',
        b: 'Ignore vendor concerns for speed',
        c: 'Abstract critical dependencies and assess switching costs against value',
        d: 'Build everything in-house',
        mmr: 370,
        tags: ["vendor-management", "strategy", "risk"]
    },
    {
        question: 'What is the most critical aspect of data modeling at scale?',
        a: 'Perfect normalization',
        b: 'Maximum denormalization',
        c: 'Aligning with access patterns while managing consistency',
        d: 'Following academic best practices',
        mmr: 375,
        tags: ["data-modeling", "scalability", "design"]
    },
    {
        question: 'How should engineering standards enforcement be approached?',
        a: 'Strict enforcement with penalties',
        b: 'Optional guidelines only',
        c: 'Automated checks with clear rationale and escape hatches',
        d: 'Trust individual judgment completely',
        mmr: 360,
        tags: ["standards", "automation", "governance"]
    },
    {
        question: 'What is the key to successful distributed team collaboration?',
        a: 'Require everyone to be online simultaneously',
        b: 'Minimize collaboration to avoid timezone issues',
        c: 'Asynchronous-first communication with intentional synchronous touchpoints',
        d: 'Rotate meeting times to share pain equally',
        mmr: 355,
        tags: ["remote-work", "collaboration", "communication"]
    },
    {
        question: 'How should system observability be designed from the start?',
        a: 'Add metrics to everything',
        b: 'Wait until problems occur',
        c: 'Define key indicators tied to business outcomes and user experience',
        d: 'Copy observability from existing systems',
        mmr: 370,
        tags: ["observability", "monitoring", "design"]
    },
    {
        question: 'What is the primary challenge in microservices governance?',
        a: 'Service naming conventions',
        b: 'Technology standardization',
        c: 'Balancing autonomy with consistency and preventing fragmentation',
        d: 'Service discovery implementation',
        mmr: 375,
        tags: ["microservices", "governance", "autonomy"]
    },
    {
        question: 'How should you approach security in complex distributed systems?',
        a: 'Focus on perimeter security',
        b: 'Trust internal network traffic',
        c: 'Implement defense in depth with zero-trust principles',
        d: 'Rely on security team for all decisions',
        mmr: 380,
        tags: ["security", "distributed-systems", "zero-trust"]
    },
    {
        question: 'What is the most effective way to reduce system complexity?',
        a: 'Hire more senior engineers',
        b: 'Create detailed documentation',
        c: 'Remove features and consolidate responsibilities',
        d: 'Add abstraction layers',
        mmr: 370,
        tags: ["complexity", "design", "simplicity"]
    },
    {
        question: 'How should you evaluate success of platform initiatives?',
        a: 'Number of features delivered',
        b: 'Team utilization metrics',
        c: 'Adoption rate and velocity improvement for product teams',
        d: 'Lines of code written',
        mmr: 365,
        tags: ["platform", "metrics", "success"]
    },
    {
        question: 'What is the key principle in designing for operational excellence?',
        a: 'Automate everything possible',
        b: 'Hire experienced operators',
        c: 'Design systems that are easy to understand and debug',
        d: 'Comprehensive monitoring coverage',
        mmr: 370,
        tags: ["operations", "design", "excellence"]
    },
    {
        question: 'How should technical roadmaps be created?',
        a: 'List all desired features',
        b: 'Follow industry trends',
        c: 'Connect technical initiatives to business outcomes with flexibility',
        d: 'Let teams propose bottom-up',
        mmr: 365,
        tags: ["roadmap", "planning", "strategy"]
    },
    {
        question: 'What is the primary consideration for data privacy in global systems?',
        a: 'Encrypt all data',
        b: 'Restrict data access',
        c: 'Design for regulatory compliance across jurisdictions from the start',
        d: 'Store all data in one region',
        mmr: 375,
        tags: ["privacy", "compliance", "global"]
    },
    {
        question: 'How should you approach technical due diligence for acquisitions?',
        a: 'Focus on code quality',
        b: 'Check technology stack compatibility',
        c: 'Assess architecture, technical debt, and integration complexity',
        d: 'Review team resumes',
        mmr: 380,
        tags: ["due-diligence", "m&a", "assessment"]
    },
    {
        question: 'What is the best strategy for managing organizational technical debt?',
        a: 'Allocate fixed percentage to pay down debt',
        b: 'Address debt when it blocks features',
        c: 'Track debt as risk and prioritize based on impact and strategic direction',
        d: 'Prevent all new debt',
        mmr: 370,
        tags: ["technical-debt", "strategy", "management"]
    },
    {
        question: 'How should system reliability targets be set across different services?',
        a: 'Same SLO for all services',
        b: 'As high as technically possible',
        c: 'Tiered based on business criticality and user impact',
        d: 'Based on current performance',
        mmr: 365,
        tags: ["reliability", "slo", "prioritization"]
    },
    {
        question: 'What is the most important factor in API versioning strategy?',
        a: 'Semantic versioning',
        b: 'Frequent major versions',
        c: 'Minimizing breaking changes while enabling evolution',
        d: 'Following REST conventions',
        mmr: 360,
        tags: ["api", "versioning", "compatibility"]
    },
    {
        question: 'How should you handle resistance to architectural changes?',
        a: 'Mandate the change from leadership',
        b: 'Compromise to make everyone happy',
        c: 'Address concerns with data and identify win-win solutions',
        d: 'Wait for natural turnover',
        mmr: 365,
        tags: ["change-management", "influence", "leadership"]
    },
    {
        question: 'What is the key to effective incident postmortems?',
        a: 'Identifying root cause',
        b: 'Creating action items',
        c: 'Building shared understanding and systemic improvements',
        d: 'Documenting timeline accurately',
        mmr: 360,
        tags: ["incidents", "postmortems", "learning"]
    },
    {
        question: 'How should testing strategy evolve as systems scale?',
        a: 'More integration tests',
        b: 'Increase test coverage percentage',
        c: 'Focus on contract tests and production verification',
        d: 'Require 100% unit test coverage',
        mmr: 370,
        tags: ["testing", "scalability", "strategy"]
    },
    {
        question: 'What is the primary goal of architecture reviews?',
        a: 'Ensure compliance with standards',
        b: 'Catch technical problems early',
        c: 'Share knowledge and improve design thinking across teams',
        d: 'Gate deployment decisions',
        mmr: 365,
        tags: ["architecture", "reviews", "collaboration"]
    },
    {
        question: 'How should you approach disaster recovery planning?',
        a: 'Focus on backup strategies',
        b: 'Test recovery annually',
        c: 'Design for failure with continuous chaos engineering',
        d: 'Document recovery procedures',
        mmr: 375,
        tags: ["disaster-recovery", "resilience", "testing"]
    },
    {
        question: 'What is the most effective way to scale technical decision-making?',
        a: 'Create architecture review boards',
        b: 'Empower staff engineers as final arbiters',
        c: 'Establish clear principles and delegate with accountability',
        d: 'Require consensus for all decisions',
        mmr: 370,
        tags: ["decision-making", "scaling", "governance"]
    },
    {
        question: 'How should cost optimization be balanced with innovation?',
        a: 'Always optimize for lowest cost',
        b: 'Innovate first, optimize later',
        c: 'Make cost visible and empower teams to make informed tradeoffs',
        d: 'Let finance team set budgets',
        mmr: 365,
        tags: ["cost", "optimization", "innovation"]
    },
    {
        question: 'What is the key consideration in designing event-driven architectures at scale?',
        a: 'Message throughput',
        b: 'Event schema design',
        c: 'Maintaining causality and handling eventual consistency',
        d: 'Choosing the right message broker',
        mmr: 380,
        tags: ["event-driven", "architecture", "consistency"]
    },
    {
        question: 'How should technical debt be prevented in growing codebases?',
        a: 'Strict code review requirements',
        b: 'Regular refactoring sprints',
        c: 'Design systems and incentives that naturally resist entropy',
        d: 'Technical debt budgets per team',
        mmr: 370,
        tags: ["technical-debt", "prevention", "systems-thinking"]
    },
    {
        question: 'What is the primary challenge in polyglot persistence strategies?',
        a: 'Learning multiple technologies',
        b: 'Licensing costs',
        c: 'Operational complexity and data consistency across systems',
        d: 'Vendor relationships',
        mmr: 375,
        tags: ["polyglot", "data", "complexity"]
    },
    {
        question: 'How should you evaluate the success of technical leadership?',
        a: 'Number of direct reports',
        b: 'Technical contributions',
        c: 'Impact on team effectiveness and organizational capability',
        d: 'Projects completed',
        mmr: 360,
        tags: ["leadership", "evaluation", "impact"]
    },
    {
        question: 'What is the best approach to managing dependencies between teams?',
        a: 'Minimize all dependencies',
        b: 'Create detailed interface contracts',
        c: 'Design for loose coupling with clear ownership and SLAs',
        d: 'Merge dependent teams',
        mmr: 365,
        tags: ["dependencies", "organization", "architecture"]
    },
    {
        question: 'How should system boundaries be determined in microservices?',
        a: 'Based on technology',
        b: 'One service per database table',
        c: 'Aligned with domain boundaries and team ownership',
        d: 'Smallest possible services',
        mmr: 375,
        tags: ["microservices", "boundaries", "ddd"]
    },
    {
        question: 'What is the most critical aspect of platform API design?',
        a: 'RESTful conventions',
        b: 'Complete feature parity',
        c: 'Enabling self-service while preventing misuse',
        d: 'Comprehensive documentation',
        mmr: 370,
        tags: ["platform", "api-design", "usability"]
    },
    {
        question: 'How should technical strategy adapt to market changes?',
        a: 'Stick to the plan',
        b: 'Pivot completely when needed',
        c: 'Maintain strategic direction while adjusting tactics',
        d: 'Let product teams drive changes',
        mmr: 365,
        tags: ["strategy", "adaptation", "planning"]
    },
    {
        question: 'What is the key to maintaining velocity as codebase complexity grows?',
        a: 'Hire more engineers',
        b: 'Better tooling',
        c: 'Invest in reducing coupling and improving modularity',
        d: 'Stricter processes',
        mmr: 370,
        tags: ["velocity", "complexity", "architecture"]
    },
    {
        question: 'How should you approach technical debt in acquired companies?',
        a: 'Rewrite immediately',
        b: 'Leave systems unchanged',
        c: 'Assess strategically and integrate incrementally',
        d: 'Run systems in parallel indefinitely',
        mmr: 375,
        tags: ["m&a", "technical-debt", "integration"]
    },
    {
        question: 'What is the primary consideration for global data residency requirements?',
        a: 'Performance optimization',
        b: 'Cost minimization',
        c: 'Compliance while maintaining operational simplicity',
        d: 'Data center locations',
        mmr: 370,
        tags: ["compliance", "data-residency", "global"]
    },
    {
        question: 'How should infrastructure be designed for hybrid cloud environments?',
        a: 'Choose one primary cloud',
        b: 'Mirror everything across clouds',
        c: 'Abstract infrastructure with portability where strategic',
        d: 'Avoid cloud entirely',
        mmr: 375,
        tags: ["cloud", "hybrid", "infrastructure"]
    },
    {
        question: 'What is the best approach to technical interviews for senior roles?',
        a: 'Focus on algorithms and data structures',
        b: 'System design only',
        c: 'Assess problem-solving, communication, and architectural judgment',
        d: 'Review past projects only',
        mmr: 360,
        tags: ["hiring", "interviews", "assessment"]
    },
    {
        question: 'How should competing technical proposals be evaluated?',
        a: 'Choose the most experienced proposer',
        b: 'Compromise between proposals',
        c: 'Define clear criteria and make decision transparent',
        d: 'Build prototypes of all options',
        mmr: 365,
        tags: ["decision-making", "evaluation", "transparency"]
    },
    {
        question: 'What is the key principle in designing self-service platforms?',
        a: 'Automate everything',
        b: 'Provide maximum flexibility',
        c: 'Make the right thing easy and the wrong thing hard',
        d: 'Comprehensive documentation',
        mmr: 370,
        tags: ["platform", "self-service", "design"]
    },
    {
        question: 'How should system performance baselines be established?',
        a: 'Based on current performance',
        b: 'Industry benchmarks',
        c: 'Derived from user experience requirements and business SLAs',
        d: 'Set aspirational targets',
        mmr: 365,
        tags: ["performance", "baselines", "sla"]
    },
    {
        question: 'What is the most important factor in organizational scaling?',
        a: 'Hiring more people',
        b: 'Better processes',
        c: 'Maintaining communication efficiency and shared context',
        d: 'Team reorganization',
        mmr: 370,
        tags: ["scaling", "organization", "communication"]
    },
    {
        question: 'How should technical excellence be measured across teams?',
        a: 'Code quality metrics',
        b: 'Bug counts',
        c: 'System reliability, velocity, and learning culture',
        d: 'Test coverage percentage',
        mmr: 365,
        tags: ["excellence", "metrics", "culture"]
    },
    {
        question: 'What is the primary challenge in consensus-building for technical decisions?',
        a: 'Time required',
        b: 'Too many opinions',
        c: 'Balancing inclusivity with decisiveness',
        d: 'Finding common ground',
        mmr: 360,
        tags: ["consensus", "decision-making", "leadership"]
    },
    {
        question: 'How should architectural evolution be managed over years?',
        a: 'Plan everything upfront',
        b: 'Evolve organically',
        c: 'Define vision with iterative steps and checkpoints',
        d: 'Rewrite every few years',
        mmr: 375,
        tags: ["architecture", "evolution", "planning"]
    },
    {
        question: 'What is the key to effective cross-team collaboration?',
        a: 'Regular meetings',
        b: 'Shared tools',
        c: 'Clear interfaces and shared goals',
        d: 'Co-location',
        mmr: 360,
        tags: ["collaboration", "teams", "interfaces"]
    },
    {
        question: 'How should technical vision be balanced with pragmatic delivery?',
        a: 'Vision always wins',
        b: 'Deliver first, improve later',
        c: 'Make incremental progress toward vision while delivering value',
        d: 'Separate vision and execution teams',
        mmr: 370,
        tags: ["vision", "pragmatism", "delivery"]
    },
    {
        question: 'What is the most critical aspect of data pipeline design at scale?',
        a: 'Processing speed',
        b: 'Data transformation logic',
        c: 'Idempotency and recoverability from failures',
        d: 'Technology choices',
        mmr: 375,
        tags: ["data-pipelines", "scalability", "reliability"]
    },
    {
        question: 'How should engineering culture be maintained during rapid growth?',
        a: 'Strict onboarding processes',
        b: 'Hire for culture fit only',
        c: 'Reinforce values through systems, practices, and visible leadership',
        d: 'Document everything',
        mmr: 365,
        tags: ["culture", "growth", "leadership"]
    },
    {
        question: 'What is the primary consideration when designing for multi-tenancy?',
        a: 'Resource isolation',
        b: 'Cost allocation',
        c: 'Balancing isolation with operational simplicity',
        d: 'Customization capabilities',
        mmr: 370,
        tags: ["multi-tenancy", "architecture", "tradeoffs"]
    },
    {
        question: 'How should infrastructure cost attribution be implemented?',
        a: 'Equal split across teams',
        b: 'Charge based on headcount',
        c: 'Tag resources and allocate based on actual usage',
        d: 'Central budget only',
        mmr: 360,
        tags: ["cost", "attribution", "infrastructure"]
    },
    {
        question: 'What is the best approach to technical debt communication?',
        a: 'Technical reports',
        b: 'Verbal updates in meetings',
        c: 'Visual dashboards tied to business metrics',
        d: 'Quarterly presentations',
        mmr: 365,
        tags: ["technical-debt", "communication", "metrics"]
    },
    {
        question: 'How should service mesh adoption be approached?',
        a: 'Deploy everywhere immediately',
        b: 'Avoid service mesh complexity',
        c: 'Evaluate against specific pain points and adopt incrementally',
        d: 'Wait for industry standardization',
        mmr: 375,
        tags: ["service-mesh", "adoption", "evaluation"]
    },
    {
        question: 'What is the key principle in API gateway design?',
        a: 'Maximum performance',
        b: 'Feature richness',
        c: 'Simple, focused responsibilities with clear ownership',
        d: 'Single gateway for everything',
        mmr: 370,
        tags: ["api-gateway", "design", "simplicity"]
    },
    {
        question: 'How should system dependencies be documented and managed?',
        a: 'Comprehensive documentation',
        b: 'Tribal knowledge',
        c: 'Living service catalogs with automated discovery',
        d: 'Architecture diagrams',
        mmr: 365,
        tags: ["dependencies", "documentation", "automation"]
    },
    {
        question: 'What is the most effective way to reduce meeting overhead?',
        a: 'Mandate no meeting days',
        b: 'Limit meeting duration',
        c: 'Clarify decision rights and default to async communication',
        d: 'Require meeting agendas',
        mmr: 355,
        tags: ["meetings", "efficiency", "communication"]
    },
    {
        question: 'How should technical standards be enforced at scale?',
        a: 'Manual code reviews',
        b: 'Trust and training only',
        c: 'Automated tooling with clear exceptions process',
        d: 'Architecture review boards',
        mmr: 370,
        tags: ["standards", "enforcement", "automation"]
    },
    {
        question: 'What is the primary challenge in designing for extensibility?',
        a: 'Predicting future requirements',
        b: 'Implementation complexity',
        c: 'Balancing flexibility with simplicity',
        d: 'Documentation requirements',
        mmr: 365,
        tags: ["extensibility", "design", "tradeoffs"]
    },
    {
        question: 'How should platform roadmaps be prioritized?',
        a: 'Loudest customer requests',
        b: 'Latest industry trends',
        c: 'Strategic leverage and adoption potential',
        d: 'Engineering team interests',
        mmr: 370,
        tags: ["platform", "roadmap", "prioritization"]
    },
    {
        question: 'What is the key to successful technical partnerships with vendors?',
        a: 'Negotiating best price',
        b: 'Detailed SLAs',
        c: 'Aligning on mutual success and maintaining open communication',
        d: 'Multi-year contracts',
        mmr: 360,
        tags: ["partnerships", "vendors", "relationships"]
    },
    {
        question: 'How should data quality be ensured in distributed systems?',
        a: 'Central validation service',
        b: 'Schema enforcement only',
        c: 'Contract testing and data lineage tracking',
        d: 'Manual data audits',
        mmr: 375,
        tags: ["data-quality", "distributed-systems", "testing"]
    },
    {
        question: 'What is the most important factor in API rate limiting design?',
        a: 'Preventing abuse',
        b: 'Cost control',
        c: 'Fair access while protecting service stability',
        d: 'Revenue generation',
        mmr: 365,
        tags: ["rate-limiting", "api", "fairness"]
    },
    {
        question: 'How should system health be defined and measured?',
        a: 'Uptime percentage',
        b: 'Error rates',
        c: 'User-facing SLIs aligned with business outcomes',
        d: 'Server metrics',
        mmr: 370,
        tags: ["health", "sli", "metrics"]
    },
    {
        question: 'What is the best approach to technical debt in monolithic applications?',
        a: 'Rewrite as microservices',
        b: 'Stop all feature work',
        c: 'Strategic strangler pattern with measured progress',
        d: 'Accept debt as unchangeable',
        mmr: 375,
        tags: ["technical-debt", "monolith", "migration"]
    },
    {
        question: 'How should cloud migration strategy be developed?',
        a: 'Lift and shift everything',
        b: 'Rewrite for cloud-native',
        c: 'Prioritize by business value and technical feasibility',
        d: 'Stay on-premise indefinitely',
        mmr: 370,
        tags: ["cloud-migration", "strategy", "prioritization"]
    },
    {
        question: 'What is the primary consideration for chaos engineering implementation?',
        a: 'Breaking production regularly',
        b: 'Testing all failure scenarios',
        c: 'Building confidence through controlled experiments',
        d: 'Automating all chaos tests',
        mmr: 375,
        tags: ["chaos-engineering", "reliability", "testing"]
    },
    {
        question: 'How should technical writing quality be improved organization-wide?',
        a: 'Hire technical writers',
        b: 'Mandatory training',
        c: 'Templates, examples, and feedback culture',
        d: 'Documentation reviews',
        mmr: 360,
        tags: ["documentation", "communication", "quality"]
    },
    {
        question: 'What is the key to effective incident management?',
        a: 'Fast response time',
        b: 'Detailed runbooks',
        c: 'Clear roles and blameless culture',
        d: 'Escalation procedures',
        mmr: 365,
        tags: ["incidents", "management", "culture"]
    },
    {
        question: 'How should feature flags be managed at scale?',
        a: 'Clean up immediately after rollout',
        b: 'Keep all flags indefinitely',
        c: 'Lifecycle management with automated cleanup',
        d: 'Avoid feature flags',
        mmr: 370,
        tags: ["feature-flags", "management", "lifecycle"]
    },
    {
        question: 'What is the most important aspect of developer experience?',
        a: 'Fast build times',
        b: 'Modern tools',
        c: 'Removing friction from common workflows',
        d: 'Comprehensive documentation',
        mmr: 365,
        tags: ["developer-experience", "productivity", "tools"]
    },
    {
        question: 'How should architectural decisions be documented?',
        a: 'Detailed design documents',
        b: 'Code comments only',
        c: 'Architecture Decision Records with context and rationale',
        d: 'Wiki pages',
        mmr: 360,
        tags: ["documentation", "adr", "decisions"]
    },
    {
        question: 'What is the primary challenge in stream processing at scale?',
        a: 'Message ordering',
        b: 'Processing latency',
        c: 'State management and exactly-once semantics',
        d: 'Data serialization',
        mmr: 380,
        tags: ["stream-processing", "scalability", "consistency"]
    },
    {
        question: 'How should system migrations be validated?',
        a: 'Comprehensive testing only',
        b: 'Gradual rollout only',
        c: 'Dark traffic and parallel runs with metrics comparison',
        d: 'User acceptance testing',
        mmr: 375,
        tags: ["migration", "validation", "testing"]
    },
    {
        question: 'What is the best approach to database schema evolution?',
        a: 'Breaking changes with downtime',
        b: 'Never change schemas',
        c: 'Backward compatible changes with expand-contract pattern',
        d: 'Version all schemas',
        mmr: 370,
        tags: ["database", "schema-evolution", "compatibility"]
    },
    {
        question: 'How should success metrics for platform teams be defined?',
        a: 'Features shipped',
        b: 'Uptime percentage',
        c: 'Product team velocity and satisfaction',
        d: 'Cost reduction',
        mmr: 365,
        tags: ["platform", "metrics", "success"]
    },
    {
        question: 'What is the key consideration in designing for operational simplicity?',
        a: 'Minimizing components',
        b: 'Reducing code',
        c: 'Making systems easy to understand and debug',
        d: 'Avoiding new technologies',
        mmr: 370,
        tags: ["operations", "simplicity", "design"]
    },
    {
        question: 'How should technical influence be built across an organization?',
        a: 'Formal authority',
        b: 'Being the smartest person',
        c: 'Consistent delivery and helping others succeed',
        d: 'Frequent presentations',
        mmr: 360,
        tags: ["influence", "leadership", "trust"]
    },
    {
        question: 'What is the most effective way to onboard senior engineers?',
        a: 'Comprehensive documentation',
        b: 'Pair programming',
        c: 'Progressively responsible tasks with mentorship',
        d: 'Formal training program',
        mmr: 355,
        tags: ["onboarding", "senior-engineers", "mentorship"]
    },
    {
        question: 'How should API breaking changes be managed?',
        a: 'Avoid all breaking changes',
        b: 'Frequent major versions',
        c: 'Long deprecation periods with clear migration paths',
        d: 'Support all versions forever',
        mmr: 365,
        tags: ["api", "breaking-changes", "migration"]
    },
    {
        question: 'What is the primary goal of platform governance?',
        a: 'Enforcing standards',
        b: 'Controlling costs',
        c: 'Enabling innovation while managing risk',
        d: 'Centralizing decisions',
        mmr: 370,
        tags: ["governance", "platform", "innovation"]
    },
    {
        question: 'How should disaster recovery testing be approached?',
        a: 'Annual full recovery drills',
        b: 'Only test backups',
        c: 'Regular partial tests with game days',
        d: 'Document procedures only',
        mmr: 375,
        tags: ["disaster-recovery", "testing", "resilience"]
    },
    {
        question: 'What is the key to effective technical mentorship?',
        a: 'Sharing technical knowledge',
        b: 'Code reviews',
        c: 'Asking questions that develop problem-solving skills',
        d: 'Regular one-on-ones',
        mmr: 360,
        tags: ["mentorship", "coaching", "development"]
    },
    {
        question: 'How should service dependencies be managed to prevent cascading failures?',
        a: 'Avoid all dependencies',
        b: 'Perfect reliability for all services',
        c: 'Circuit breakers and graceful degradation',
        d: 'Synchronous retries',
        mmr: 375,
        tags: ["dependencies", "resilience", "failures"]
    },
    {
        question: 'What is the most important factor in database selection?',
        a: 'Performance benchmarks',
        b: 'Feature completeness',
        c: 'Operational maturity and team expertise',
        d: 'Cost per transaction',
        mmr: 370,
        tags: ["database", "selection", "operations"]
    },
    {
        question: 'How should technical presentations be structured for executive audiences?',
        a: 'Detailed technical explanations',
        b: 'High-level overviews only',
        c: 'Business impact first with supporting technical details',
        d: 'Focus on technology trends',
        mmr: 365,
        tags: ["communication", "executives", "presentations"]
    },
    {
        question: 'What is the primary challenge in managing technical complexity?',
        a: 'Documentation gaps',
        b: 'Skill shortages',
        c: 'Emergent behavior from interactions',
        d: 'Tool limitations',
        mmr: 375,
        tags: ["complexity", "systems-thinking", "management"]
    },
    {
        question: 'How should cross-team standards be established?',
        a: 'Top-down mandates',
        b: 'Bottom-up proposals',
        c: 'Collaborative working groups with clear decision process',
        d: 'External consultants',
        mmr: 360,
        tags: ["standards", "collaboration", "governance"]
    },
    {
        question: 'What is the key consideration in microservices testing strategy?',
        a: 'Unit test coverage',
        b: 'End-to-end tests',
        c: 'Contract tests and production monitoring',
        d: 'Integration tests',
        mmr: 370,
        tags: ["testing", "microservices", "strategy"]
    },
    {
        question: 'How should platform adoption be measured?',
        a: 'Number of teams using it',
        b: 'API call volume',
        c: 'Value delivered and team satisfaction',
        d: 'Features available',
        mmr: 365,
        tags: ["platform", "adoption", "metrics"]
    },
    {
        question: 'What is the most effective approach to reducing alert fatigue?',
        a: 'Reduce alert sensitivity',
        b: 'Route to different channels',
        c: 'Actionable alerts tied to customer impact',
        d: 'Alert aggregation',
        mmr: 370,
        tags: ["alerting", "operations", "fatigue"]
    },
    {
        question: 'How should technical strategy be communicated to engineering teams?',
        a: 'Detailed documents',
        b: 'Quarterly all-hands',
        c: 'Regular updates with clear connection to daily work',
        d: 'Email announcements',
        mmr: 360,
        tags: ["strategy", "communication", "teams"]
    },
    {
        question: 'What is the primary goal of API documentation?',
        a: 'Complete reference',
        b: 'Examples for every endpoint',
        c: 'Enable successful integration with minimal support',
        d: 'Technical accuracy',
        mmr: 365,
        tags: ["documentation", "api", "usability"]
    },
    {
        question: 'How should service ownership be defined?',
        a: 'Team that wrote it',
        b: 'Team that uses it most',
        c: 'Clear accountability for reliability and evolution',
        d: 'Shared ownership',
        mmr: 370,
        tags: ["ownership", "services", "accountability"]
    },
    {
        question: 'What is the key to sustainable on-call rotations?',
        a: 'More engineers in rotation',
        b: 'Higher compensation',
        c: 'Reducing toil and meaningful escalation policies',
        d: 'Follow-the-sun coverage',
        mmr: 365,
        tags: ["on-call", "operations", "sustainability"]
    },
    {
        question: 'How should technical debt be factored into project estimates?',
        a: 'Add fixed percentage buffer',
        b: 'Ignore in estimates',
        c: 'Explicitly identify and communicate impact',
        d: 'Address debt separately',
        mmr: 360,
        tags: ["technical-debt", "estimation", "planning"]
    },
    {
        question: 'What is the most important aspect of cache invalidation strategy?',
        a: 'TTL settings',
        b: 'Cache warming',
        c: 'Consistency guarantees matching business requirements',
        d: 'Invalidation performance',
        mmr: 370,
        tags: ["caching", "invalidation", "consistency"]
    },
    {
        question: 'How should system bottlenecks be identified?',
        a: 'Code profiling',
        b: 'Team knowledge',
        c: 'End-to-end tracing with request flow analysis',
        d: 'Load testing',
        mmr: 375,
        tags: ["performance", "bottlenecks", "analysis"]
    },
    {
        question: 'What is the primary consideration for event schema design?',
        a: 'Minimal payload size',
        b: 'Rich data inclusion',
        c: 'Evolvability and backward compatibility',
        d: 'Strong typing',
        mmr: 370,
        tags: ["events", "schema", "evolution"]
    },
    {
        question: 'How should infrastructure automation be prioritized?',
        a: 'Automate everything immediately',
        b: 'Manual operations only',
        c: 'Focus on high-frequency, high-risk operations',
        d: 'Let teams decide individually',
        mmr: 365,
        tags: ["automation", "infrastructure", "prioritization"]
    },
    {
        question: 'What is the key to effective incident communication?',
        a: 'Frequent updates',
        b: 'Technical details',
        c: 'Clear status and impact for different audiences',
        d: 'Root cause analysis',
        mmr: 360,
        tags: ["incidents", "communication", "stakeholders"]
    },
    {
        question: 'How should team API contracts be maintained?',
        a: 'Documentation only',
        b: 'Verbal agreements',
        c: 'Versioned specifications with automated testing',
        d: 'Code comments',
        mmr: 370,
        tags: ["contracts", "api", "testing"]
    },
    {
        question: 'What is the most effective way to reduce deployment risk?',
        a: 'More testing',
        b: 'Longer QA cycles',
        c: 'Small, frequent deployments with quick rollback',
        d: 'Deployment freezes',
        mmr: 375,
        tags: ["deployment", "risk", "continuous-delivery"]
    },
    {
        question: 'How should observability be balanced with cost?',
        a: 'Minimize all observability',
        b: 'Maximize all metrics',
        c: 'Focus on actionable signals tied to business SLOs',
        d: 'Sample everything randomly',
        mmr: 370,
        tags: ["observability", "cost", "optimization"]
    },
    {
        question: 'What is the primary challenge in designing for multi-cloud?',
        a: 'Tooling differences',
        b: 'Cost management',
        c: 'Abstraction complexity versus cloud-specific optimization',
        d: 'Vendor relationships',
        mmr: 380,
        tags: ["multi-cloud", "architecture", "tradeoffs"]
    },
    {
        question: 'How should engineering metrics be used?',
        a: 'Individual performance evaluation',
        b: 'Team comparisons',
        c: 'System improvement and learning',
        d: 'Capacity planning only',
        mmr: 365,
        tags: ["metrics", "measurement", "culture"]
    },
    {
        question: 'What is the key principle in building resilient distributed systems?',
        a: 'Perfect reliability',
        b: 'Avoiding failures',
        c: 'Design for failure and graceful degradation',
        d: 'Redundancy everywhere',
        mmr: 375,
        tags: ["resilience", "distributed-systems", "design"]
    },
    {
        question: 'How should platform deprecations be communicated?',
        a: 'Immediate removal',
        b: 'Email announcement',
        c: 'Long runway with migration support and clear timeline',
        d: 'Let teams discover organically',
        mmr: 370,
        tags: ["platform", "deprecation", "communication"]
    },
    {
        question: 'What is the most important factor in API consistency?',
        a: 'Following REST perfectly',
        b: 'Matching industry standards',
        c: 'Predictable patterns across your organization',
        d: 'Using latest conventions',
        mmr: 365,
        tags: ["api", "consistency", "design"]
    },
    {
        question: 'How should system capacity be planned for black swan events?',
        a: 'Based on historical data',
        b: 'Maximum possible capacity',
        c: 'Elastic scaling with safety buffers and load shedding',
        d: 'Ignore unpredictable events',
        mmr: 375,
        tags: ["capacity-planning", "resilience", "scalability"]
    },
    {
        question: 'What is the primary goal of engineering enablement teams?',
        a: 'Building internal tools',
        b: 'Setting standards',
        c: 'Multiplying productivity across product teams',
        d: 'Managing infrastructure',
        mmr: 370,
        tags: ["enablement", "productivity", "platform"]
    },
    {
        question: 'How should technical decisions be made under uncertainty?',
        a: 'Wait for more information',
        b: 'Follow gut instinct',
        c: 'Make reversible decisions quickly, irreversible decisions carefully',
        d: 'Build all options',
        mmr: 365,
        tags: ["decision-making", "uncertainty", "judgment"]
    },
    {
        question: 'What is the key to maintaining architectural consistency?',
        a: 'Strict enforcement',
        b: 'Detailed blueprints',
        c: 'Shared principles and patterns with clear rationale',
        d: 'Central architecture team',
        mmr: 370,
        tags: ["architecture", "consistency", "principles"]
    },
    {
        question: 'How should infrastructure costs be optimized without sacrificing reliability?',
        a: 'Reduce all resources',
        b: 'Accept current costs',
        c: 'Right-size based on actual usage patterns and load testing',
        d: 'Move to cheaper providers',
        mmr: 365,
        tags: ["cost-optimization", "reliability", "infrastructure"]
    },
    {
        question: 'What is the most effective approach to technical debt awareness?',
        a: 'Quarterly reports',
        b: 'Bug tracking systems',
        c: 'Continuous visibility through dashboards and team discussions',
        d: 'Annual reviews',
        mmr: 360,
        tags: ["technical-debt", "awareness", "transparency"]
    },
    {
        question: 'How should platform teams balance innovation with stability?',
        a: 'Stability always wins',
        b: 'Innovation always wins',
        c: 'Separate channels for stable and experimental features',
        d: 'Quarterly innovation cycles',
        mmr: 370,
        tags: ["platform", "innovation", "stability"]
    },
    {
        question: 'What is the primary consideration in designing for accessibility at scale?',
        a: 'WCAG compliance',
        b: 'Assistive technology support',
        c: 'Building accessibility into platform and design systems',
        d: 'Manual testing',
        mmr: 375,
        tags: ["accessibility", "platform", "design-systems"]
    },
    {
        question: 'How should system architecture be documented for new team members?',
        a: 'Comprehensive diagrams',
        b: 'Code documentation',
        c: 'Progressive disclosure from high-level to detailed views',
        d: 'Video walkthroughs',
        mmr: 360,
        tags: ["documentation", "architecture", "onboarding"]
    },
    {
        question: 'What is the key to successful large-scale refactoring?',
        a: 'Big bang rewrites',
        b: 'Feature freeze',
        c: 'Incremental migration with metrics and rollback capability',
        d: 'Separate refactoring team',
        mmr: 375,
        tags: ["refactoring", "migration", "risk"]
    },
    {
        question: 'How should engineering career ladders be designed?',
        a: 'Based on years of experience',
        b: 'Purely technical skills',
        c: 'Multiple paths valuing different types of impact',
        d: 'Management track only',
        mmr: 365,
        tags: ["career-development", "ladders", "growth"]
    },
    {
        question: 'What is the most important aspect of distributed tracing implementation?',
        a: 'Capturing all spans',
        b: 'Minimal overhead',
        c: 'Correlation across service boundaries with sampling',
        d: 'Rich metadata',
        mmr: 370,
        tags: ["tracing", "distributed-systems", "observability"]
    },
    {
        question: 'How should platform SLAs be set?',
        a: 'Match external SLAs',
        b: 'As high as possible',
        c: 'Based on customer needs with margin for dependencies',
        d: 'Industry standards',
        mmr: 365,
        tags: ["sla", "platform", "reliability"]
    },
    {
        question: 'What is the primary challenge in organizational knowledge sharing?',
        a: 'Finding time',
        b: 'Creating content',
        c: 'Making information discoverable and kept current',
        d: 'Encouraging participation',
        mmr: 360,
        tags: ["knowledge-sharing", "documentation", "culture"]
    },
    {
        question: 'How should technical leadership be developed in senior engineers?',
        a: 'Promote to management',
        b: 'Formal training programs',
        c: 'Increasing scope with mentorship and feedback',
        d: 'Assign lead roles',
        mmr: 370,
        tags: ["leadership-development", "mentorship", "growth"]
    },
    {
        question: 'What is the key consideration in API rate limit design?',
        a: 'Preventing abuse',
        b: 'Revenue generation',
        c: 'Fair access while protecting system stability',
        d: 'Simple implementation',
        mmr: 365,
        tags: ["rate-limiting", "api", "fairness"]
    },
    {
        question: 'How should system health checks be designed?',
        a: 'Simple ping endpoints',
        b: 'Full integration tests',
        c: 'Tiered checks reflecting actual dependency health',
        d: 'Database connectivity only',
        mmr: 370,
        tags: ["health-checks", "monitoring", "design"]
    },
    {
        question: 'What is the most effective way to build technical credibility?',
        a: 'Advanced degrees',
        b: 'Years of experience',
        c: 'Consistent delivery and helping others succeed',
        d: 'Speaking at conferences',
        mmr: 360,
        tags: ["credibility", "influence", "leadership"]
    },
    {
        question: 'How should data retention policies be determined?',
        a: 'Keep everything forever',
        b: 'Minimal retention',
        c: 'Balance compliance, cost, and analytical value',
        d: 'Industry standards',
        mmr: 365,
        tags: ["data-retention", "compliance", "cost"]
    },
    {
        question: 'What is the primary goal of architecture review processes?',
        a: 'Gatekeeping quality',
        b: 'Ensuring compliance',
        c: 'Knowledge sharing and identifying risks early',
        d: 'Slowing down projects',
        mmr: 370,
        tags: ["architecture-review", "collaboration", "quality"]
    },
    {
        question: 'How should platform evolution be balanced with customer needs?',
        a: 'Customer requests only',
        b: 'Platform vision only',
        c: 'Strategic roadmap informed by customer feedback',
        d: 'Alternate between both',
        mmr: 365,
        tags: ["platform", "evolution", "customers"]
    },
    {
        question: 'What is the key to effective root cause analysis?',
        a: 'Finding the proximate cause',
        b: 'Identifying human error',
        c: 'Understanding systemic factors and contributing conditions',
        d: 'Fast resolution',
        mmr: 370,
        tags: ["rca", "incidents", "learning"]
    },
    {
        question: 'How should engineering standards balance consistency with innovation?',
        a: 'Strict consistency',
        b: 'Total flexibility',
        c: 'Standards for commodity, flexibility for differentiation',
        d: 'Team choice',
        mmr: 365,
        tags: ["standards", "innovation", "balance"]
    },
    {
        question: 'What is the most important factor in service boundary design?',
        a: 'Technical concerns',
        b: 'Team size',
        c: 'Domain boundaries and change patterns',
        d: 'Database schemas',
        mmr: 375,
        tags: ["service-boundaries", "ddd", "architecture"]
    },
    {
        question: 'How should system complexity be measured?',
        a: 'Lines of code',
        b: 'Number of services',
        c: 'Coupling, cognitive load, and operational burden',
        d: 'Cyclomatic complexity',
        mmr: 370,
        tags: ["complexity", "metrics", "measurement"]
    },
    {
        question: 'What is the primary consideration in designing audit logging?',
        a: 'Log everything',
        b: 'Minimal logging',
        c: 'Balance compliance needs with storage costs and privacy',
        d: 'User activity only',
        mmr: 365,
        tags: ["audit-logging", "compliance", "privacy"]
    },
    {
        question: 'How should technical strategy respond to competitive threats?',
        a: 'Copy competitor features',
        b: 'Ignore competition',
        c: 'Maintain strategic focus while adapting tactics',
        d: 'Pivot completely',
        mmr: 370,
        tags: ["strategy", "competition", "adaptation"]
    },
    {
        question: 'What is the key to maintaining system quality under pressure?',
        a: 'Strict processes',
        b: 'More testing',
        c: 'Strong engineering culture and automated guardrails',
        d: 'Dedicated quality team',
        mmr: 375,
        tags: ["quality", "culture", "pressure"]
    },
    {
        question: 'How should staff engineers spend their time?',
        a: 'Writing code exclusively',
        b: 'Meetings only',
        c: 'Balance of technical work, mentorship, and strategic influence',
        d: 'Architecture planning',
        mmr: 360,
        tags: ["time-management", "staff-engineer", "priorities"]
    },
    {
        question: 'What is the most effective approach to preventing production incidents?',
        a: 'Comprehensive testing',
        b: 'Change management',
        c: 'Defense in depth with multiple failure prevention layers',
        d: 'Incident reviews',
        mmr: 375,
        tags: ["prevention", "incidents", "reliability"]
    },
    {
        question: 'How should platform maturity be assessed?',
        a: 'Feature count',
        b: 'Adoption rate',
        c: 'Self-service capability and operational stability',
        d: 'Documentation completeness',
        mmr: 370,
        tags: ["platform", "maturity", "assessment"]
    },
    {
        question: 'What is the primary challenge in global system design?',
        a: 'Network latency',
        b: 'Timezones',
        c: 'Balancing local requirements with global consistency',
        d: 'Language support',
        mmr: 380,
        tags: ["global", "architecture", "complexity"]
    },
    {
        question: 'How should engineering values be reinforced?',
        a: 'Posting on walls',
        b: 'Annual reviews',
        c: 'Consistently applied in decisions and recognition',
        d: 'Onboarding training',
        mmr: 365,
        tags: ["values", "culture", "reinforcement"]
    },
    {
        question: 'What is the key to sustainable technical excellence?',
        a: 'High standards',
        b: 'Great engineers',
        c: 'Systems that make excellence easy and sustainable',
        d: 'Code reviews',
        mmr: 370,
        tags: ["excellence", "sustainability", "systems-thinking"]
    }
];
exports.default = staffDevQuestions;
