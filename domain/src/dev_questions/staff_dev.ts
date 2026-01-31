const staffDevQuestions = [
    {
        question: 'What is the primary responsibility of a staff engineer in cross-team architecture decisions?',
        a: 'To enforce strict architectural standards and ensure compliance across all teams consistently',
        b: 'To delegate technical work',
        c: 'To facilitate consensus while ensuring technical alignment across teams',
        d: 'To guide architecture discussions without mandating solutions',
        mmr: 350,
        tags: ["leadership", "architecture", "collaboration"]
    },
    {
        question: 'How should technical debt be prioritized at the organizational level?',
        a: 'Balance against business value, risk exposure, and strategic goals using comprehensive metrics',
        b: 'Ignore until problems arise',
        c: 'Balance against business value and risk using metrics and stakeholder input',
        d: 'Quantify impact and prioritize by business criticality',
        mmr: 360,
        tags: ["technical-debt", "strategy", "prioritization"]
    },
    {
        question: 'What is the most effective approach to influencing technical direction without direct authority?',
        a: 'Build consensus through comprehensive data analysis, working prototypes, and collaborative problem-solving sessions',
        b: 'Create detailed docs',
        c: 'Build consensus through data, prototypes, and collaborative problem-solving',
        d: 'Demonstrate value through examples and trusted relationships',
        mmr: 370,
        tags: ["influence", "leadership", "strategy"]
    },
    {
        question: 'How should you approach scaling architectural decisions across multiple autonomous teams?',
        a: 'Define architectural principles and clear guardrails while allowing team-specific implementation approaches',
        b: 'Let teams choose freely',
        c: 'Define principles and guardrails while allowing team-specific implementations',
        d: 'Create shared standards with flexibility for local context',
        mmr: 380,
        tags: ["architecture", "scaling", "autonomy"]
    },
    {
        question: 'What is the key consideration when evaluating build vs buy decisions at scale?',
        a: 'Assess total cost of ownership, strategic differentiation potential, and organizational capability to maintain',
        b: 'Choose based on team votes',
        c: 'Assess total cost of ownership, strategic differentiation, and organizational capability',
        d: 'Evaluate whether building provides competitive advantage',
        mmr: 365,
        tags: ["strategy", "build-vs-buy", "economics"]
    },
    {
        question: 'How should you handle conflicting technical opinions between senior engineers on different teams?',
        a: 'Facilitate structured decision-making processes with clear evaluation criteria and comprehensive stakeholder alignment',
        b: 'Let them debate freely',
        c: 'Facilitate structured decision-making with clear criteria and stakeholder alignment',
        d: 'Create objective evaluation framework for comparing approaches',
        mmr: 355,
        tags: ["conflict-resolution", "leadership", "collaboration"]
    },
    {
        question: 'What is the most important factor when designing for systems at extreme scale?',
        a: 'Planning for graceful degradation, operational simplicity, and sustainable maintenance over the long term',
        b: 'Optimizing for peak speed',
        c: 'Planning for graceful degradation and operational simplicity',
        d: 'Designing for failure modes and recovery',
        mmr: 375,
        tags: ["scalability", "reliability", "operations"]
    },
    {
        question: 'How should architectural standards be established in a growing organization?',
        a: 'Evolve them iteratively with comprehensive input from practitioners and clear documented rationale for each decision',
        b: 'Have the CTO define rules',
        c: 'Evolve them iteratively with input from practitioners and clear rationale',
        d: 'Collaborate with teams to create living documents',
        mmr: 365,
        tags: ["standards", "governance", "culture"]
    },
    {
        question: 'What is the primary goal of technical strategy?',
        a: 'To align technical capabilities with business objectives and organizational goals over an extended time horizon',
        b: 'To predict future tech',
        c: 'To align technical capabilities with business objectives over time',
        d: 'To enable business outcomes through technology choices',
        mmr: 380,
        tags: ["strategy", "alignment", "planning"]
    },
    {
        question: 'How should you mentor senior engineers to develop strategic thinking?',
        a: 'Guide them through real strategic decisions with increasing levels of responsibility and accountability',
        b: 'Include them in meetings',
        c: 'Guide them through real strategic decisions with increasing responsibility',
        d: 'Delegate ownership of initiatives with coaching',
        mmr: 360,
        tags: ["mentorship", "leadership-development", "growth"]
    },
    {
        question: 'What is the best approach to introducing major architectural changes?',
        a: 'Build coalition support through incremental demonstrations, continuous feedback loops, and stakeholder engagement',
        b: 'Prototype in secret first',
        c: 'Build coalition through incremental demonstrations and feedback loops',
        d: 'Start with pilot projects to prove viability',
        mmr: 370,
        tags: ["change-management", "architecture", "influence"]
    },
    {
        question: 'How should platform teams balance feature requests from multiple product teams?',
        a: 'Optimize for maximum leverage, strategic platform evolution, and long-term architectural sustainability',
        b: 'Work on leadership tasks',
        c: 'Optimize for maximum leverage and strategic platform evolution',
        d: 'Prioritize features with broadest impact and reusability',
        mmr: 365,
        tags: ["platform", "prioritization", "strategy"]
    },
    {
        question: 'What is the key to maintaining system quality as an organization scales?',
        a: 'Designing systems and processes that make the right thing easy and wrong thing difficult',
        b: 'Strict code review only',
        c: 'Designing systems and processes that make the right thing easy',
        d: 'Building guardrails into tooling and infrastructure',
        mmr: 375,
        tags: ["quality", "scaling", "systems-thinking"]
    },
    {
        question: 'How should you approach modernizing legacy systems with business dependencies?',
        a: 'Incremental migration with clear business value at each step and minimal disruption to operations',
        b: 'Maintain legacy forever',
        c: 'Incremental migration with clear business value at each step',
        d: 'Strangler fig pattern with parallel operation',
        mmr: 370,
        tags: ["legacy", "migration", "strategy"]
    },
    {
        question: 'What is the most critical aspect of incident response at scale?',
        a: 'Coordinated communication, systematic learning from failures, and continuous improvement processes',
        b: 'Quick fixes only',
        c: 'Coordinated communication and learning from failures',
        d: 'Clear escalation paths and blameless postmortems',
        mmr: 360,
        tags: ["incidents", "reliability", "culture"]
    },
    {
        question: 'How should technical vision be communicated across an organization?',
        a: 'Through compelling stories, concrete demos, and incremental wins that build momentum and engagement',
        b: 'In quarterly meetings',
        c: 'Through stories, demos, and incremental wins that build momentum',
        d: 'With consistent messaging adapted to different audiences',
        mmr: 365,
        tags: ["communication", "vision", "influence"]
    },
    {
        question: 'What is the primary challenge in designing multi-region active-active systems?',
        a: 'Data consistency, conflict resolution across regions, and managing eventual consistency guarantees',
        b: 'Cost management only',
        c: 'Data consistency and conflict resolution across regions',
        d: 'Ensuring low-latency while maintaining data integrity',
        mmr: 385,
        tags: ["distributed-systems", "multi-region", "consistency"]
    },
    {
        question: 'How should you evaluate whether to consolidate or maintain diverse technology stacks?',
        a: 'Assess cognitive load, operational complexity, strategic value, and long-term maintenance implications',
        b: 'Follow industry trends',
        c: 'Assess cognitive load, operational complexity, and strategic value',
        d: 'Measure team productivity impact and maintenance burden',
        mmr: 370,
        tags: ["technology-strategy", "complexity", "tradeoffs"]
    },
    {
        question: 'What is the most effective way to build engineering culture?',
        a: 'Model desired behaviors consistently and reinforce through systems, practices, and organizational structures',
        b: 'Hire for culture fit',
        c: 'Model desired behaviors and reinforce through systems and practices',
        d: 'Lead by example with visible commitment to values',
        mmr: 365,
        tags: ["culture", "leadership", "systems-thinking"]
    },
    {
        question: 'How should performance optimization be approached at the system level?',
        a: 'Identify bottlenecks through comprehensive data analysis and optimize for business impact and user experience',
        b: 'Focus on slowest part',
        c: 'Identify bottlenecks through data and optimize for business impact',
        d: 'Profile production workloads and optimize critical paths',
        mmr: 360,
        tags: ["performance", "optimization", "data-driven"]
    },
    {
        question: 'What is the key consideration when establishing SLOs for critical services?',
        a: 'Balance customer expectations, operational cost, organizational capability, and engineering investment',
        b: 'Match competitor standards',
        c: 'Balance customer expectations, cost, and organizational capability',
        d: 'Define error budgets based on user tolerance',
        mmr: 370,
        tags: ["slo", "reliability", "tradeoffs"]
    },
    {
        question: 'How should cross-functional collaboration be structured for major initiatives?',
        a: 'Create shared ownership with clear interfaces, well-defined communication patterns, and mutual accountability',
        b: 'Have weekly status calls',
        c: 'Create shared ownership with clear interfaces and communication patterns',
        d: 'Establish working agreements and shared objectives',
        mmr: 360,
        tags: ["collaboration", "organization", "structure"]
    },
    {
        question: 'What is the most important factor in API design for platform services?',
        a: 'Long-term evolvability, backward compatibility, and minimizing breaking changes for downstream consumers',
        b: 'Feature completeness only',
        c: 'Long-term evolvability and backward compatibility',
        d: 'Designing for extension without modification',
        mmr: 365,
        tags: ["api-design", "platform", "evolution"]
    },
    {
        question: 'How should you approach capacity planning for unpredictable growth?',
        a: 'Design for elasticity with comprehensive monitoring, automated scaling, and proactive capacity forecasting',
        b: 'Scale reactively only',
        c: 'Design for elasticity with monitoring and automated scaling',
        d: 'Build headroom with graceful degradation strategies',
        mmr: 370,
        tags: ["capacity-planning", "scalability", "operations"]
    },
    {
        question: 'What is the primary consideration when choosing between SQL and NoSQL at scale?',
        a: 'Access patterns, consistency requirements, operational expertise, and long-term maintenance capabilities',
        b: 'Current team skills',
        c: 'Access patterns, consistency requirements, and operational expertise',
        d: 'Data model fit and scalability requirements',
        mmr: 365,
        tags: ["database", "architecture", "tradeoffs"]
    },
    {
        question: 'How should technical debt be communicated to non-technical stakeholders?',
        a: 'Frame in terms of business risk, velocity impact, opportunity cost, and competitive disadvantage potential',
        b: 'Avoid mentioning debt',
        c: 'Frame in terms of business risk, velocity impact, and opportunity cost',
        d: 'Translate to business metrics like time-to-market',
        mmr: 360,
        tags: ["communication", "technical-debt", "stakeholders"]
    },
    {
        question: 'What is the best approach to fostering innovation in established organizations?',
        a: 'Reduce friction for experimentation, celebrate learning from failures, and create safe spaces for exploration',
        b: 'Run hackathons often',
        c: 'Reduce friction for experimentation and celebrate learning from failures',
        d: 'Allocate dedicated time for exploration projects',
        mmr: 365,
        tags: ["innovation", "culture", "experimentation"]
    },
    {
        question: 'How should you handle vendor lock-in concerns?',
        a: 'Abstract critical dependencies and assess switching costs against value delivered and strategic importance',
        b: 'Ignore vendor concerns',
        c: 'Abstract critical dependencies and assess switching costs against value',
        d: 'Maintain portability for strategic components',
        mmr: 370,
        tags: ["vendor-management", "strategy", "risk"]
    },
    {
        question: 'What is the most critical aspect of data modeling at scale?',
        a: 'Aligning with access patterns while managing consistency, maintaining flexibility, and enabling evolution',
        b: 'Maximum denormalization',
        c: 'Aligning with access patterns while managing consistency',
        d: 'Optimizing for read patterns and query performance',
        mmr: 375,
        tags: ["data-modeling", "scalability", "design"]
    },
    {
        question: 'How should engineering standards enforcement be approached?',
        a: 'Automated checks with clear rationale, well-defined escape hatches, and continuous feedback mechanisms',
        b: 'Optional guidelines',
        c: 'Automated checks with clear rationale and escape hatches',
        d: 'Shift-left with tooling and pre-commit hooks',
        mmr: 360,
        tags: ["standards", "automation", "governance"]
    },
    {
        question: 'What is the key to successful distributed team collaboration?',
        a: 'Asynchronous-first communication with intentional synchronous touchpoints and comprehensive documentation',
        b: 'Minimize collaboration',
        c: 'Asynchronous-first communication with intentional synchronous touchpoints',
        d: 'Written communication with timezone-aware meeting schedules',
        mmr: 355,
        tags: ["remote-work", "collaboration", "communication"]
    },
    {
        question: 'How should system observability be designed from the start?',
        a: 'Define key indicators tied to business outcomes, user experience, and operational health metrics',
        b: 'Wait until problems',
        c: 'Define key indicators tied to business outcomes and user experience',
        d: 'Instrument critical paths with distributed tracing',
        mmr: 370,
        tags: ["observability", "monitoring", "design"]
    },
    {
        question: 'What is the primary challenge in microservices governance?',
        a: 'Balancing team autonomy with organizational consistency, preventing fragmentation, and maintaining standards',
        b: 'Technology standardization',
        c: 'Balancing autonomy with consistency and preventing fragmentation',
        d: 'Creating boundaries without stifling innovation',
        mmr: 375,
        tags: ["microservices", "governance", "autonomy"]
    },
    {
        question: 'How should you approach security in complex distributed systems?',
        a: 'Implement defense in depth with comprehensive zero-trust principles, layered security, and continuous verification',
        b: 'Trust internal network',
        c: 'Implement defense in depth with zero-trust principles',
        d: 'Verify every request and encrypt all traffic',
        mmr: 380,
        tags: ["security", "distributed-systems", "zero-trust"]
    },
    {
        question: 'What is the most effective way to reduce system complexity?',
        a: 'Remove features, consolidate responsibilities, and eliminate unnecessary abstractions from the system',
        b: 'Create detailed docs',
        c: 'Remove features and consolidate responsibilities',
        d: 'Simplify through deletion and consolidation',
        mmr: 370,
        tags: ["complexity", "design", "simplicity"]
    },
    {
        question: 'How should you evaluate success of platform initiatives?',
        a: 'Adoption rate, velocity improvement for product teams, and overall developer satisfaction metrics',
        b: 'Team utilization only',
        c: 'Adoption rate and velocity improvement for product teams',
        d: 'Measure developer productivity and satisfaction',
        mmr: 365,
        tags: ["platform", "metrics", "success"]
    },
    {
        question: 'What is the key principle in designing for operational excellence?',
        a: 'Design systems that are easy to understand, debug, and maintain under operational pressure',
        b: 'Hire experienced ops',
        c: 'Design systems that are easy to understand and debug',
        d: 'Build for debuggability and disaster recovery',
        mmr: 370,
        tags: ["operations", "design", "excellence"]
    },
    {
        question: 'How should technical roadmaps be created?',
        a: 'Connect technical initiatives to business outcomes with flexibility and room for adaptation over time',
        b: 'Follow industry trends',
        c: 'Connect technical initiatives to business outcomes with flexibility',
        d: 'Align with business goals while maintaining agility',
        mmr: 365,
        tags: ["roadmap", "planning", "strategy"]
    },
    {
        question: 'What is the primary consideration for data privacy in global systems?',
        a: 'Design for regulatory compliance across multiple jurisdictions from the start with built-in flexibility',
        b: 'Restrict data access',
        c: 'Design for regulatory compliance across jurisdictions from the start',
        d: 'Data residency and privacy-by-design principles',
        mmr: 375,
        tags: ["privacy", "compliance", "global"]
    },
    {
        question: 'How should you approach technical due diligence for acquisitions?',
        a: 'Assess architecture quality, technical debt burden, integration complexity, and cultural alignment factors',
        b: 'Check technology stack',
        c: 'Assess architecture, technical debt, and integration complexity',
        d: 'Evaluate technical risks and integration costs',
        mmr: 380,
        tags: ["due-diligence", "m&a", "assessment"]
    },
    {
        question: 'What is the best strategy for managing organizational technical debt?',
        a: 'Track debt as strategic risk and prioritize based on impact, cost, and alignment with strategic direction',
        b: 'Address debt when blocking',
        c: 'Track debt as risk and prioritize based on impact and strategic direction',
        d: 'Maintain debt inventory and prioritize by business value',
        mmr: 370,
        tags: ["technical-debt", "strategy", "management"]
    },
    {
        question: 'How should system reliability targets be set across different services?',
        a: 'Tiered based on business criticality, user impact, and cost-benefit analysis of additional reliability',
        b: 'Based on current metrics',
        c: 'Tiered based on business criticality and user impact',
        d: 'Define error budgets aligned with customer expectations',
        mmr: 365,
        tags: ["reliability", "slo", "prioritization"]
    },
    {
        question: 'What is the most important factor in API versioning strategy?',
        a: 'Minimizing breaking changes while enabling system evolution and maintaining developer experience quality',
        b: 'Frequent major versions',
        c: 'Minimizing breaking changes while enabling evolution',
        d: 'Support multiple versions with graceful deprecation',
        mmr: 360,
        tags: ["api", "versioning", "compatibility"]
    },
    {
        question: 'How should you handle resistance to architectural changes?',
        a: 'Address concerns with comprehensive data, identify win-win solutions, and build coalition support gradually',
        b: 'Compromise to satisfy all',
        c: 'Address concerns with data and identify win-win solutions',
        d: 'Listen to objections and find mutual benefits',
        mmr: 365,
        tags: ["change-management", "influence", "leadership"]
    },
    {
        question: 'What is the key to effective incident postmortems?',
        a: 'Building shared understanding, identifying systemic improvements, and fostering blameless learning culture',
        b: 'Creating action items',
        c: 'Building shared understanding and systemic improvements',
        d: 'Focus on process improvements not individual blame',
        mmr: 360,
        tags: ["incidents", "postmortems", "learning"]
    },
    {
        question: 'How should testing strategy evolve as systems scale?',
        a: 'Focus on contract tests, production verification, and monitoring-based testing approaches at scale',
        b: 'Increase test coverage',
        c: 'Focus on contract tests and production verification',
        d: 'Shift to integration tests and observability',
        mmr: 370,
        tags: ["testing", "scalability", "strategy"]
    },
    {
        question: 'What is the primary goal of architecture reviews?',
        a: 'Share knowledge broadly, improve design thinking across teams, and elevate architectural capabilities',
        b: 'Catch technical problems',
        c: 'Share knowledge and improve design thinking across teams',
        d: 'Foster learning and raise design standards',
        mmr: 365,
        tags: ["architecture", "reviews", "collaboration"]
    },
    {
        question: 'How should you approach disaster recovery planning?',
        a: 'Design for failure with continuous chaos engineering, regular drills, and automated recovery procedures',
        b: 'Test recovery annually',
        c: 'Design for failure with continuous chaos engineering',
        d: 'Practice failure scenarios through game days',
        mmr: 375,
        tags: ["disaster-recovery", "resilience", "testing"]
    },
    {
        question: 'What is the most effective way to scale technical decision-making?',
        a: 'Establish clear architectural principles and delegate decision authority with accountability mechanisms',
        b: 'Empower staff engineers',
        c: 'Establish clear principles and delegate with accountability',
        d: 'Distribute decisions through RFC process',
        mmr: 370,
        tags: ["decision-making", "scaling", "governance"]
    },
    {
        question: 'How should cost optimization be balanced with innovation?',
        a: 'Make cost visible to teams and empower them to make informed tradeoffs aligned with business priorities',
        b: 'Innovate first optimize later',
        c: 'Make cost visible and empower teams to make informed tradeoffs',
        d: 'Create cost awareness and budget accountability',
        mmr: 365,
        tags: ["cost", "optimization", "innovation"]
    },
    {
        question: 'What is the key consideration in designing event-driven architectures at scale?',
        a: 'Maintaining causality relationships, handling eventual consistency gracefully, and managing event ordering',
        b: 'Event schema design',
        c: 'Maintaining causality and handling eventual consistency',
        d: 'Event ordering and at-least-once delivery',
        mmr: 380,
        tags: ["event-driven", "architecture", "consistency"]
    },
    {
        question: 'How should technical debt be prevented in growing codebases?',
        a: 'Design systems and organizational incentives that naturally resist entropy and encourage clean architecture',
        b: 'Regular refactoring sprints',
        c: 'Design systems and incentives that naturally resist entropy',
        d: 'Build quality into development workflow',
        mmr: 370,
        tags: ["technical-debt", "prevention", "systems-thinking"]
    },
    {
        question: 'What is the primary challenge in polyglot persistence strategies?',
        a: 'Operational complexity, data consistency across heterogeneous systems, and managing transaction boundaries',
        b: 'Licensing costs',
        c: 'Operational complexity and data consistency across systems',
        d: 'Managing multiple database technologies',
        mmr: 375,
        tags: ["polyglot", "data", "complexity"]
    },
    {
        question: 'How should you evaluate the success of technical leadership?',
        a: 'Impact on team effectiveness, organizational capability growth, and long-term technical health metrics',
        b: 'Technical contributions',
        c: 'Impact on team effectiveness and organizational capability',
        d: 'Multiplier effect on team productivity',
        mmr: 360,
        tags: ["leadership", "evaluation", "impact"]
    },
    {
        question: 'What is the best approach to managing dependencies between teams?',
        a: 'Design for loose coupling with clear ownership boundaries, well-defined SLAs, and explicit interfaces',
        b: 'Create detailed contracts',
        c: 'Design for loose coupling with clear ownership and SLAs',
        d: 'Define service contracts and communication protocols',
        mmr: 365,
        tags: ["dependencies", "organization", "architecture"]
    },
    {
        question: 'How should system boundaries be determined in microservices?',
        a: 'Aligned with domain boundaries, team ownership structures, and natural seams in business capabilities',
        b: 'One service per table',
        c: 'Aligned with domain boundaries and team ownership',
        d: 'Follow business domain and bounded contexts',
        mmr: 375,
        tags: ["microservices", "boundaries", "ddd"]
    },
    {
        question: 'What is the most critical aspect of platform API design?',
        a: 'Enabling self-service capabilities while preventing misuse and maintaining security guardrails effectively',
        b: 'Complete feature parity',
        c: 'Enabling self-service while preventing misuse',
        d: 'Developer experience with appropriate constraints',
        mmr: 370,
        tags: ["platform", "api-design", "usability"]
    },
    {
        question: 'How should technical strategy adapt to market changes?',
        a: 'Maintain strategic direction and vision while adjusting tactical execution based on market feedback',
        b: 'Pivot completely when needed',
        c: 'Maintain strategic direction while adjusting tactics',
        d: 'Keep long-term vision flexible on short-term paths',
        mmr: 365,
        tags: ["strategy", "adaptation", "planning"]
    },
    {
        question: 'What is the key to maintaining velocity as codebase complexity grows?',
        a: 'Invest in reducing coupling, improving modularity, and creating clear architectural boundaries systematically',
        b: 'Better tooling',
        c: 'Invest in reducing coupling and improving modularity',
        d: 'Continuous refactoring and architectural hygiene',
        mmr: 370,
        tags: ["velocity", "complexity", "architecture"]
    },
    {
        question: 'How should you approach technical debt in acquired companies?',
        a: 'Assess strategically, integrate incrementally, and prioritize based on business value and technical risk',
        b: 'Leave systems unchanged',
        c: 'Assess strategically and integrate incrementally',
        d: 'Evaluate impact and plan phased modernization',
        mmr: 375,
        tags: ["m&a", "technical-debt", "integration"]
    },
    {
        question: 'What is the primary consideration for global data residency requirements?',
        a: 'Compliance with regulations while maintaining operational simplicity and acceptable performance characteristics',
        b: 'Cost minimization only',
        c: 'Compliance while maintaining operational simplicity',
        d: 'Meeting legal requirements with data sovereignty',
        mmr: 370,
        tags: ["compliance", "data-residency", "global"]
    },
    {
        question: 'How should infrastructure be designed for hybrid cloud environments?',
        a: 'Abstract infrastructure with portability where strategically valuable while avoiding unnecessary complexity',
        b: 'Mirror everything across',
        c: 'Abstract infrastructure with portability where strategic',
        d: 'Use cloud-agnostic tools for critical workloads',
        mmr: 375,
        tags: ["cloud", "hybrid", "infrastructure"]
    },
    {
        question: 'What is the best approach to technical interviews for senior roles?',
        a: 'Assess problem-solving abilities, communication skills, architectural judgment, and cultural fit comprehensively',
        b: 'System design only',
        c: 'Assess problem-solving, communication, and architectural judgment',
        d: 'Evaluate systems thinking and collaboration skills',
        mmr: 360,
        tags: ["hiring", "interviews", "assessment"]
    },
    {
        question: 'How should competing technical proposals be evaluated?',
        a: 'Define clear evaluation criteria, make decision process transparent, and document rationale thoroughly',
        b: 'Compromise between ideas',
        c: 'Define clear criteria and make decision transparent',
        d: 'Create objective scoring framework',
        mmr: 365,
        tags: ["decision-making", "evaluation", "transparency"]
    },
    {
        question: 'What is the key principle in designing self-service platforms?',
        a: 'Make the right thing easy and the wrong thing hard through thoughtful design and appropriate constraints',
        b: 'Provide maximum flexibility',
        c: 'Make the right thing easy and the wrong thing hard',
        d: 'Enable developers with guardrails',
        mmr: 370,
        tags: ["platform", "self-service", "design"]
    },
    {
        question: 'How should system performance baselines be established?',
        a: 'Derived from user experience requirements, business SLAs, and customer satisfaction impact analysis',
        b: 'Industry benchmarks only',
        c: 'Derived from user experience requirements and business SLAs',
        d: 'Based on customer expectations and contracts',
        mmr: 365,
        tags: ["performance", "baselines", "sla"]
    },
    {
        question: 'What is the most important factor in organizational scaling?',
        a: 'Maintaining communication efficiency, shared context, and preserving cultural values throughout growth',
        b: 'Better processes only',
        c: 'Maintaining communication efficiency and shared context',
        d: 'Preserving culture through intentional practices',
        mmr: 370,
        tags: ["scaling", "organization", "communication"]
    },
    {
        question: 'How should technical excellence be measured across teams?',
        a: 'System reliability, velocity, learning culture, and continuous improvement across all engineering dimensions',
        b: 'Bug counts only',
        c: 'System reliability, velocity, and learning culture',
        d: 'Outcome metrics and continuous learning',
        mmr: 365,
        tags: ["excellence", "metrics", "culture"]
    },
    {
        question: 'What is the primary challenge in consensus-building for technical decisions?',
        a: 'Balancing inclusivity with decisiveness while ensuring diverse perspectives are heard and valued',
        b: 'Too many opinions',
        c: 'Balancing inclusivity with decisiveness',
        d: 'Making timely decisions with broad input',
        mmr: 360,
        tags: ["consensus", "decision-making", "leadership"]
    },
    {
        question: 'How should architectural evolution be managed over years?',
        a: 'Define compelling vision with iterative steps, clear checkpoints, and continuous feedback mechanisms',
        b: 'Evolve organically only',
        c: 'Define vision with iterative steps and checkpoints',
        d: 'Set direction with incremental milestones',
        mmr: 375,
        tags: ["architecture", "evolution", "planning"]
    },
    {
        question: 'What is the key to effective cross-team collaboration?',
        a: 'Clear interfaces, shared goals, mutual accountability, and regular alignment on priorities',
        b: 'Shared tools only',
        c: 'Clear interfaces and shared goals',
        d: 'Well-defined contracts and common objectives',
        mmr: 360,
        tags: ["collaboration", "teams", "interfaces"]
    },
    {
        question: 'How should technical vision be balanced with pragmatic delivery?',
        a: 'Make incremental progress toward vision while delivering value and maintaining momentum on both fronts',
        b: 'Deliver first improve later',
        c: 'Make incremental progress toward vision while delivering value',
        d: 'Advance long-term goals through near-term wins',
        mmr: 370,
        tags: ["vision", "pragmatism", "delivery"]
    },
    {
        question: 'What is the most critical aspect of data pipeline design at scale?',
        a: 'Idempotency and recoverability from failures with strong consistency guarantees and error handling',
        b: 'Data transformation logic',
        c: 'Idempotency and recoverability from failures',
        d: 'Retry logic and exactly-once processing',
        mmr: 375,
        tags: ["data-pipelines", "scalability", "reliability"]
    },
    {
        question: 'How should engineering culture be maintained during rapid growth?',
        a: 'Reinforce values through systems, practices, visible leadership, and continuous cultural reinforcement',
        b: 'Hire for culture fit',
        c: 'Reinforce values through systems, practices, and visible leadership',
        d: 'Model values in hiring and promotion decisions',
        mmr: 365,
        tags: ["culture", "growth", "leadership"]
    },
    {
        question: 'What is the primary consideration when designing for multi-tenancy?',
        a: 'Balancing isolation with operational simplicity while maintaining security and performance guarantees',
        b: 'Cost allocation only',
        c: 'Balancing isolation with operational simplicity',
        d: 'Data separation without operational burden',
        mmr: 370,
        tags: ["multi-tenancy", "architecture", "tradeoffs"]
    },
    {
        question: 'How should infrastructure cost attribution be implemented?',
        a: 'Tag resources comprehensively and allocate based on actual usage with transparent reporting mechanisms',
        b: 'Charge by headcount',
        c: 'Tag resources and allocate based on actual usage',
        d: 'Showback metrics with chargeback options',
        mmr: 360,
        tags: ["cost", "attribution", "infrastructure"]
    },
    {
        question: 'What is the best approach to technical debt communication?',
        a: 'Visual dashboards tied to business metrics with clear prioritization and transparent progress tracking',
        b: 'Verbal updates only',
        c: 'Visual dashboards tied to business metrics',
        d: 'Quantified impact with remediation roadmap',
        mmr: 365,
        tags: ["technical-debt", "communication", "metrics"]
    },
    {
        question: 'How should service mesh adoption be approached?',
        a: 'Evaluate against specific pain points and adopt incrementally with clear success criteria and rollback plans',
        b: 'Avoid service mesh',
        c: 'Evaluate against specific pain points and adopt incrementally',
        d: 'Solve concrete problems not adopt technology',
        mmr: 375,
        tags: ["service-mesh", "adoption", "evaluation"]
    },
    {
        question: 'What is the key principle in API gateway design?',
        a: 'Simple, focused responsibilities with clear ownership, bounded context, and minimal coupling patterns',
        b: 'Feature richness only',
        c: 'Simple, focused responsibilities with clear ownership',
        d: 'Single responsibility per gateway layer',
        mmr: 370,
        tags: ["api-gateway", "design", "simplicity"]
    },
    {
        question: 'How should system dependencies be documented and managed?',
        a: 'Living service catalogs with automated discovery, dependency tracking, and continuous validation mechanisms',
        b: 'Tribal knowledge only',
        c: 'Living service catalogs with automated discovery',
        d: 'Automated service graph generation and updates',
        mmr: 365,
        tags: ["dependencies", "documentation", "automation"]
    },
    {
        question: 'What is the most effective way to reduce meeting overhead?',
        a: 'Clarify decision rights, default to async communication, and establish clear meeting purpose guidelines',
        b: 'Limit meeting length',
        c: 'Clarify decision rights and default to async communication',
        d: 'Document decisions and use written updates',
        mmr: 355,
        tags: ["meetings", "efficiency", "communication"]
    },
    {
        question: 'How should technical standards be enforced at scale?',
        a: 'Automated tooling with clear exceptions process, continuous feedback, and collaborative improvement cycles',
        b: 'Trust and training',
        c: 'Automated tooling with clear exceptions process',
        d: 'Build enforcement into CI/CD pipelines',
        mmr: 370,
        tags: ["standards", "enforcement", "automation"]
    },
    {
        question: 'What is the primary challenge in designing for extensibility?',
        a: 'Balancing flexibility with simplicity while avoiding over-engineering and premature abstraction patterns',
        b: 'Implementation complexity',
        c: 'Balancing flexibility with simplicity',
        d: 'Anticipating needs without over-abstracting',
        mmr: 365,
        tags: ["extensibility", "design", "tradeoffs"]
    },
    {
        question: 'How should platform roadmaps be prioritized?',
        a: 'Strategic leverage, adoption potential, and alignment with organizational goals and product roadmaps',
        b: 'Latest industry trends',
        c: 'Strategic leverage and adoption potential',
        d: 'Value delivery and ecosystem maturity',
        mmr: 370,
        tags: ["platform", "roadmap", "prioritization"]
    },
    {
        question: 'What is the key to successful technical partnerships with vendors?',
        a: 'Aligning on mutual success metrics, maintaining open communication, and building trust relationships',
        b: 'Detailed SLAs only',
        c: 'Aligning on mutual success and maintaining open communication',
        d: 'Shared accountability and transparency',
        mmr: 360,
        tags: ["partnerships", "vendors", "relationships"]
    },
    {
        question: 'How should data quality be ensured in distributed systems?',
        a: 'Contract testing, data lineage tracking, validation at boundaries, and continuous quality monitoring',
        b: 'Schema enforcement',
        c: 'Contract testing and data lineage tracking',
        d: 'Schema validation and data observability',
        mmr: 375,
        tags: ["data-quality", "distributed-systems", "testing"]
    },
    {
        question: 'What is the most important factor in API rate limiting design?',
        a: 'Fair access while protecting service stability, maintaining user experience, and preventing system degradation',
        b: 'Cost control only',
        c: 'Fair access while protecting service stability',
        d: 'Prevent abuse without hurting legitimate users',
        mmr: 365,
        tags: ["rate-limiting", "api", "fairness"]
    },
    {
        question: 'How should system health be defined and measured?',
        a: 'User-facing SLIs aligned with business outcomes, customer satisfaction, and operational efficiency metrics',
        b: 'Error rates only',
        c: 'User-facing SLIs aligned with business outcomes',
        d: 'Customer experience metrics and availability',
        mmr: 370,
        tags: ["health", "sli", "metrics"]
    },
    {
        question: 'What is the best approach to technical debt in monolithic applications?',
        a: 'Strategic strangler pattern with measured progress, clear milestones, and continuous value delivery',
        b: 'Stop all feature work',
        c: 'Strategic strangler pattern with measured progress',
        d: 'Incremental extraction with business value',
        mmr: 375,
        tags: ["technical-debt", "monolith", "migration"]
    },
    {
        question: 'How should cloud migration strategy be developed?',
        a: 'Prioritize by business value, technical feasibility, risk assessment, and organizational readiness factors',
        b: 'Rewrite for cloud-native',
        c: 'Prioritize by business value and technical feasibility',
        d: 'Assess workloads for lift-shift vs replatform',
        mmr: 370,
        tags: ["cloud-migration", "strategy", "prioritization"]
    },
    {
        question: 'What is the primary consideration for chaos engineering implementation?',
        a: 'Building confidence through controlled experiments, gradual complexity increase, and continuous learning',
        b: 'Testing all failures',
        c: 'Building confidence through controlled experiments',
        d: 'Progressive failure injection with hypotheses',
        mmr: 375,
        tags: ["chaos-engineering", "reliability", "testing"]
    },
    {
        question: 'How should technical writing quality be improved organization-wide?',
        a: 'Templates, examples, feedback culture, regular reviews, and continuous improvement processes organization-wide',
        b: 'Mandatory training only',
        c: 'Templates, examples, and feedback culture',
        d: 'Documentation champions and peer review',
        mmr: 360,
        tags: ["documentation", "communication", "quality"]
    },
    {
        question: 'What is the key to effective incident management?',
        a: 'Clear roles, blameless culture, structured response procedures, and continuous improvement mechanisms',
        b: 'Detailed runbooks only',
        c: 'Clear roles and blameless culture',
        d: 'Incident commander model and postmortems',
        mmr: 365,
        tags: ["incidents", "management", "culture"]
    },
    {
        question: 'How should feature flags be managed at scale?',
        a: 'Lifecycle management with automated cleanup, clear ownership, and regular flag hygiene practices',
        b: 'Keep all flags forever',
        c: 'Lifecycle management with automated cleanup',
        d: 'Expiration policies and removal tracking',
        mmr: 370,
        tags: ["feature-flags", "management", "lifecycle"]
    },
    {
        question: 'What is the most important aspect of developer experience?',
        a: 'Removing friction from common workflows while maintaining safety and enabling rapid iteration',
        b: 'Modern tools only',
        c: 'Removing friction from common workflows',
        d: 'Fast feedback loops and low cognitive load',
        mmr: 365,
        tags: ["developer-experience", "productivity", "tools"]
    },
    {
        question: 'How should architectural decisions be documented?',
        a: 'Architecture Decision Records with context, rationale, consequences, and regular review mechanisms',
        b: 'Code comments',
        c: 'Architecture Decision Records with context and rationale',
        d: 'ADRs capturing trade-offs and alternatives considered',
        mmr: 360,
        tags: ["documentation", "adr", "decisions"]
    },
    {
        question: 'What is the primary challenge in stream processing at scale?',
        a: 'State management, exactly-once semantics, fault tolerance, and maintaining processing guarantees',
        b: 'Processing latency',
        c: 'State management and exactly-once semantics',
        d: 'Windowing and out-of-order event handling',
        mmr: 380,
        tags: ["stream-processing", "scalability", "consistency"]
    },
    {
        question: 'How should system migrations be validated?',
        a: 'Dark traffic, parallel runs with metrics comparison, gradual rollout, and comprehensive validation',
        b: 'Gradual rollout',
        c: 'Dark traffic and parallel runs with metrics comparison',
        d: 'Shadow mode and incremental cutover',
        mmr: 375,
        tags: ["migration", "validation", "testing"]
    },
    {
        question: 'What is the best approach to database schema evolution?',
        a: 'Backward compatible changes with expand-contract pattern, staged rollout, and comprehensive validation',
        b: 'Never change schemas',
        c: 'Backward compatible changes with expand-contract pattern',
        d: 'Additive changes with graceful rollback',
        mmr: 370,
        tags: ["database", "schema-evolution", "compatibility"]
    },
    {
        question: 'How should success metrics for platform teams be defined?',
        a: 'Product team velocity improvement, satisfaction, adoption, and strategic impact on business outcomes',
        b: 'Uptime percentage',
        c: 'Product team velocity and satisfaction',
        d: 'Developer productivity and platform usage',
        mmr: 365,
        tags: ["platform", "metrics", "success"]
    },
    {
        question: 'What is the key consideration in designing for operational simplicity?',
        a: 'Making systems easy to understand, debug, and maintain under operational pressure and stress conditions',
        b: 'Reducing code lines',
        c: 'Making systems easy to understand and debug',
        d: 'Prioritizing debuggability and operational clarity',
        mmr: 370,
        tags: ["operations", "simplicity", "design"]
    },
    {
        question: 'How should technical influence be built across an organization?',
        a: 'Consistent delivery, helping others succeed, and building trust through repeated positive outcomes',
        b: 'Being the smartest',
        c: 'Consistent delivery and helping others succeed',
        d: 'Earning credibility through results and support',
        mmr: 360,
        tags: ["influence", "leadership", "trust"]
    },
    {
        question: 'What is the most effective way to onboard senior engineers?',
        a: 'Progressively responsible tasks with mentorship, context building, and strategic alignment discussions',
        b: 'Pair programming only',
        c: 'Progressively responsible tasks with mentorship',
        d: 'Graduated ownership with coaching support',
        mmr: 355,
        tags: ["onboarding", "senior-engineers", "mentorship"]
    },
    {
        question: 'How should API breaking changes be managed?',
        a: 'Long deprecation periods with clear migration paths, comprehensive documentation, and support resources',
        b: 'Frequent major bumps',
        c: 'Long deprecation periods with clear migration paths',
        d: 'Multi-version support during transitions',
        mmr: 365,
        tags: ["api", "breaking-changes", "migration"]
    },
    {
        question: 'What is the primary goal of platform governance?',
        a: 'Enabling innovation while managing risk, maintaining standards, and ensuring organizational alignment',
        b: 'Controlling costs only',
        c: 'Enabling innovation while managing risk',
        d: 'Balancing autonomy with consistency',
        mmr: 370,
        tags: ["governance", "platform", "innovation"]
    },
    {
        question: 'How should disaster recovery testing be approached?',
        a: 'Regular partial tests with game days, gradual complexity increase, and continuous improvement cycles',
        b: 'Only test backups',
        c: 'Regular partial tests with game days',
        d: 'Chaos engineering and failover drills',
        mmr: 375,
        tags: ["disaster-recovery", "testing", "resilience"]
    },
    {
        question: 'What is the key to effective technical mentorship?',
        a: 'Asking questions that develop problem-solving skills, critical thinking, and independent decision-making',
        b: 'Code reviews only',
        c: 'Asking questions that develop problem-solving skills',
        d: 'Coaching through guided discovery',
        mmr: 360,
        tags: ["mentorship", "coaching", "development"]
    },
    {
        question: 'How should service dependencies be managed to prevent cascading failures?',
        a: 'Circuit breakers, graceful degradation, timeout management, and comprehensive fallback strategies',
        b: 'Perfect reliability always',
        c: 'Circuit breakers and graceful degradation',
        d: 'Bulkheads and failure isolation patterns',
        mmr: 375,
        tags: ["dependencies", "resilience", "failures"]
    },
    {
        question: 'What is the most important factor in database selection?',
        a: 'Operational maturity, team expertise, long-term support, and alignment with access patterns',
        b: 'Feature completeness only',
        c: 'Operational maturity and team expertise',
        d: 'Team capability and operational requirements',
        mmr: 370,
        tags: ["database", "selection", "operations"]
    },
    {
        question: 'How should technical presentations be structured for executive audiences?',
        a: 'Business impact first with supporting technical details, clear recommendations, and decision frameworks',
        b: 'High-level overviews',
        c: 'Business impact first with supporting technical details',
        d: 'Lead with outcomes and recommendations',
        mmr: 365,
        tags: ["communication", "executives", "presentations"]
    },
    {
        question: 'What is the primary challenge in managing technical complexity?',
        a: 'Emergent behavior from component interactions, cascading effects, and unpredictable system dynamics',
        b: 'Skill shortages only',
        c: 'Emergent behavior from interactions',
        d: 'Non-linear effects across components',
        mmr: 375,
        tags: ["complexity", "systems-thinking", "management"]
    },
    {
        question: 'How should cross-team standards be established?',
        a: 'Collaborative working groups with clear decision process, transparent rationale, and stakeholder input',
        b: 'Bottom-up proposals',
        c: 'Collaborative working groups with clear decision process',
        d: 'RFC process with stakeholder input',
        mmr: 360,
        tags: ["standards", "collaboration", "governance"]
    },
    {
        question: 'What is the key consideration in microservices testing strategy?',
        a: 'Contract tests, production monitoring, service virtualization, and comprehensive observability tooling',
        b: 'End-to-end tests only',
        c: 'Contract tests and production monitoring',
        d: 'API contracts with synthetic monitoring',
        mmr: 370,
        tags: ["testing", "microservices", "strategy"]
    },
    {
        question: 'How should platform adoption be measured?',
        a: 'Value delivered, team satisfaction, productivity gains, and strategic alignment with organizational goals',
        b: 'API call volume',
        c: 'Value delivered and team satisfaction',
        d: 'Developer happiness and business outcomes',
        mmr: 365,
        tags: ["platform", "adoption", "metrics"]
    },
    {
        question: 'What is the most effective approach to reducing alert fatigue?',
        a: 'Actionable alerts tied to customer impact with clear escalation paths and automated remediation',
        b: 'Route to channels',
        c: 'Actionable alerts tied to customer impact',
        d: 'High signal-to-noise ratio alerts',
        mmr: 370,
        tags: ["alerting", "operations", "fatigue"]
    },
    {
        question: 'How should technical strategy be communicated to engineering teams?',
        a: 'Regular updates with clear connection to daily work, tangible examples, and opportunities for feedback',
        b: 'Quarterly all-hands',
        c: 'Regular updates with clear connection to daily work',
        d: 'Continuous context through multiple channels',
        mmr: 360,
        tags: ["strategy", "communication", "teams"]
    },
    {
        question: 'What is the primary goal of API documentation?',
        a: 'Enable successful integration with minimal support while maintaining accuracy and comprehensive coverage',
        b: 'Examples for endpoints',
        c: 'Enable successful integration with minimal support',
        d: 'Self-service onboarding for developers',
        mmr: 365,
        tags: ["documentation", "api", "usability"]
    },
    {
        question: 'How should service ownership be defined?',
        a: 'Clear accountability for reliability, evolution, operational excellence, and continuous improvement',
        b: 'Team that uses most',
        c: 'Clear accountability for reliability and evolution',
        d: 'End-to-end responsibility for service lifecycle',
        mmr: 370,
        tags: ["ownership", "services", "accountability"]
    },
    {
        question: 'What is the key to sustainable on-call rotations?',
        a: 'Reducing toil, meaningful escalation policies, appropriate compensation, and continuous process improvement',
        b: 'Higher compensation',
        c: 'Reducing toil and meaningful escalation policies',
        d: 'Automation and reasonable workload',
        mmr: 365,
        tags: ["on-call", "operations", "sustainability"]
    },
    {
        question: 'How should technical debt be factored into project estimates?',
        a: 'Explicitly identify, communicate impact on velocity, and create transparent tradeoff discussions',
        b: 'Ignore in estimates',
        c: 'Explicitly identify and communicate impact',
        d: 'Surface hidden costs to stakeholders',
        mmr: 360,
        tags: ["technical-debt", "estimation", "planning"]
    },
    {
        question: 'What is the most important aspect of cache invalidation strategy?',
        a: 'Consistency guarantees matching business requirements while balancing performance and operational simplicity',
        b: 'Cache warming only',
        c: 'Consistency guarantees matching business requirements',
        d: 'TTL strategy aligned with data freshness needs',
        mmr: 370,
        tags: ["caching", "invalidation", "consistency"]
    },
    {
        question: 'How should system bottlenecks be identified?',
        a: 'End-to-end tracing with request flow analysis, performance profiling, and comprehensive metrics collection',
        b: 'Team knowledge only',
        c: 'End-to-end tracing with request flow analysis',
        d: 'Profiling production workloads under load',
        mmr: 375,
        tags: ["performance", "bottlenecks", "analysis"]
    },
    {
        question: 'What is the primary consideration for event schema design?',
        a: 'Evolvability, backward compatibility, forward compatibility, and minimizing downstream breaking changes',
        b: 'Rich data inclusion',
        c: 'Evolvability and backward compatibility',
        d: 'Schema versioning and additive changes only',
        mmr: 370,
        tags: ["events", "schema", "evolution"]
    },
    {
        question: 'How should infrastructure automation be prioritized?',
        a: 'Focus on high-frequency, high-risk operations with clear ROI and measurable impact on team velocity',
        b: 'Manual operations',
        c: 'Focus on high-frequency, high-risk operations',
        d: 'Automate painful repetitive tasks first',
        mmr: 365,
        tags: ["automation", "infrastructure", "prioritization"]
    },
    {
        question: 'What is the key to effective incident communication?',
        a: 'Clear status, impact assessment for different audiences, action items, and appropriate communication cadence',
        b: 'Technical details',
        c: 'Clear status and impact for different audiences',
        d: 'Timely updates tailored to stakeholders',
        mmr: 360,
        tags: ["incidents", "communication", "stakeholders"]
    },
    {
        question: 'How should team API contracts be maintained?',
        a: 'Versioned specifications with automated testing, continuous validation, and clear ownership boundaries',
        b: 'Verbal agreements',
        c: 'Versioned specifications with automated testing',
        d: 'OpenAPI specs with contract tests',
        mmr: 370,
        tags: ["contracts", "api", "testing"]
    },
    {
        question: 'What is the most effective way to reduce deployment risk?',
        a: 'Small, frequent deployments with quick rollback capability, comprehensive monitoring, and gradual rollout',
        b: 'Longer QA cycles',
        c: 'Small, frequent deployments with quick rollback',
        d: 'Progressive rollout with feature flags',
        mmr: 375,
        tags: ["deployment", "risk", "continuous-delivery"]
    },
    {
        question: 'How should observability be balanced with cost?',
        a: 'Focus on actionable signals tied to business SLOs with strategic sampling and data retention policies',
        b: 'Maximize all metrics',
        c: 'Focus on actionable signals tied to business SLOs',
        d: 'Sample high-cardinality data strategically',
        mmr: 370,
        tags: ["observability", "cost", "optimization"]
    },
    {
        question: 'What is the primary challenge in designing for multi-cloud?',
        a: 'Abstraction complexity versus cloud-specific optimization tradeoffs and operational management overhead',
        b: 'Cost management only',
        c: 'Abstraction complexity versus cloud-specific optimization',
        d: 'Portable abstractions vs native features',
        mmr: 380,
        tags: ["multi-cloud", "architecture", "tradeoffs"]
    },
    {
        question: 'How should engineering metrics be used?',
        a: 'System improvement, learning, process optimization, and identifying opportunities for positive change',
        b: 'Team comparisons',
        c: 'System improvement and learning',
        d: 'Continuous improvement not evaluation',
        mmr: 365,
        tags: ["metrics", "measurement", "culture"]
    },
    {
        question: 'What is the key principle in building resilient distributed systems?',
        a: 'Design for failure, graceful degradation, comprehensive fallback strategies, and continuous resilience testing',
        b: 'Avoiding failures',
        c: 'Design for failure and graceful degradation',
        d: 'Assume failure and design recovery paths',
        mmr: 375,
        tags: ["resilience", "distributed-systems", "design"]
    },
    {
        question: 'How should platform deprecations be communicated?',
        a: 'Long runway with migration support, clear timeline, comprehensive documentation, and stakeholder engagement',
        b: 'Email announcement',
        c: 'Long runway with migration support and clear timeline',
        d: 'Multi-phase sunset with active migration help',
        mmr: 370,
        tags: ["platform", "deprecation", "communication"]
    },
    {
        question: 'What is the most important factor in API consistency?',
        a: 'Predictable patterns across your organization with clear documentation and consistent developer experience',
        b: 'Matching industry',
        c: 'Predictable patterns across your organization',
        d: 'Design guidelines and style guides',
        mmr: 365,
        tags: ["api", "consistency", "design"]
    },
    {
        question: 'How should system capacity be planned for black swan events?',
        a: 'Elastic scaling with safety buffers, load shedding strategies, and comprehensive degradation planning',
        b: 'Maximum capacity',
        c: 'Elastic scaling with safety buffers and load shedding',
        d: 'Graceful degradation under extreme load',
        mmr: 375,
        tags: ["capacity-planning", "resilience", "scalability"]
    },
    {
        question: 'What is the primary goal of engineering enablement teams?',
        a: 'Multiplying productivity across product teams through tools, platforms, and removing friction systematically',
        b: 'Setting standards',
        c: 'Multiplying productivity across product teams',
        d: 'Force multipliers for engineering org',
        mmr: 370,
        tags: ["enablement", "productivity", "platform"]
    },
    {
        question: 'How should technical decisions be made under uncertainty?',
        a: 'Make reversible decisions quickly with clear evaluation criteria, irreversible decisions carefully and deliberately',
        b: 'Follow gut instinct',
        c: 'Make reversible decisions quickly, irreversible decisions carefully',
        d: 'Two-way doors fast, one-way doors slow',
        mmr: 365,
        tags: ["decision-making", "uncertainty", "judgment"]
    },
    {
        question: 'What is the key to maintaining architectural consistency?',
        a: 'Shared principles and patterns with clear rationale, continuous reinforcement, and collaborative evolution',
        b: 'Detailed blueprints',
        c: 'Shared principles and patterns with clear rationale',
        d: 'Living architecture guidelines and reviews',
        mmr: 370,
        tags: ["architecture", "consistency", "principles"]
    },
    {
        question: 'How should infrastructure costs be optimized without sacrificing reliability?',
        a: 'Right-size based on actual usage patterns, load testing validation, and continuous cost monitoring',
        b: 'Accept current costs',
        c: 'Right-size based on actual usage patterns and load testing',
        d: 'Match resources to actual workloads',
        mmr: 365,
        tags: ["cost-optimization", "reliability", "infrastructure"]
    },
    {
        question: 'What is the most effective approach to technical debt awareness?',
        a: 'Continuous visibility through dashboards, team discussions, regular prioritization, and transparent communication',
        b: 'Bug tracking',
        c: 'Continuous visibility through dashboards and team discussions',
        d: 'Track and communicate debt actively',
        mmr: 360,
        tags: ["technical-debt", "awareness", "transparency"]
    },
    {
        question: 'How should platform teams balance innovation with stability?',
        a: 'Separate channels for stable and experimental features with clear graduation criteria and support levels',
        b: 'Innovation always',
        c: 'Separate channels for stable and experimental features',
        d: 'Alpha/beta/GA tiers with SLAs',
        mmr: 370,
        tags: ["platform", "innovation", "stability"]
    },
    {
        question: 'What is the primary consideration in designing for accessibility at scale?',
        a: 'Building accessibility into platform, design systems, automated testing, and development workflows comprehensively',
        b: 'Assistive technology',
        c: 'Building accessibility into platform and design systems',
        d: 'Shift-left with built-in compliance',
        mmr: 375,
        tags: ["accessibility", "platform", "design-systems"]
    },
    {
        question: 'How should system architecture be documented for new team members?',
        a: 'Progressive disclosure from high-level to detailed views with interactive elements and concrete examples',
        b: 'Code documentation',
        c: 'Progressive disclosure from high-level to detailed views',
        d: 'Layered diagrams with drill-down capability',
        mmr: 360,
        tags: ["documentation", "architecture", "onboarding"]
    },
    {
        question: 'What is the key to successful large-scale refactoring?',
        a: 'Incremental migration with comprehensive metrics, rollback capability, and continuous validation throughout',
        b: 'Feature freeze',
        c: 'Incremental migration with metrics and rollback capability',
        d: 'Strangler pattern with parallel operation',
        mmr: 375,
        tags: ["refactoring", "migration", "risk"]
    },
    {
        question: 'How should engineering career ladders be designed?',
        a: 'Multiple paths valuing different types of impact with clear progression criteria and growth opportunities',
        b: 'Purely technical',
        c: 'Multiple paths valuing different types of impact',
        d: 'IC and management tracks with equivalence',
        mmr: 365,
        tags: ["career-development", "ladders", "growth"]
    },
    {
        question: 'What is the most important aspect of distributed tracing implementation?',
        a: 'Correlation across service boundaries with strategic sampling, low overhead, and actionable insights',
        b: 'Minimal overhead',
        c: 'Correlation across service boundaries with sampling',
        d: 'Request flow visibility with tail-based sampling',
        mmr: 370,
        tags: ["tracing", "distributed-systems", "observability"]
    },
    {
        question: 'How should platform SLAs be set?',
        a: 'Based on customer needs with margin for dependencies, realistic targets, and sustainable operational burden',
        b: 'As high as possible',
        c: 'Based on customer needs with margin for dependencies',
        d: 'Derived from downstream requirements plus buffer',
        mmr: 365,
        tags: ["sla", "platform", "reliability"]
    },
    {
        question: 'What is the primary challenge in organizational knowledge sharing?',
        a: 'Making information discoverable, kept current, trusted, and accessible when needed most by team members',
        b: 'Creating content',
        c: 'Making information discoverable and kept current',
        d: 'Findability and freshness of documentation',
        mmr: 360,
        tags: ["knowledge-sharing", "documentation", "culture"]
    },
    {
        question: 'How should technical leadership be developed in senior engineers?',
        a: 'Increasing scope with mentorship, feedback, stretch assignments, and opportunities for strategic influence',
        b: 'Formal training',
        c: 'Increasing scope with mentorship and feedback',
        d: 'Delegation with coaching and growth projects',
        mmr: 370,
        tags: ["leadership-development", "mentorship", "growth"]
    },
    {
        question: 'What is the key consideration in API rate limit design?',
        a: 'Fair access while protecting system stability with transparent limits and appropriate error messaging',
        b: 'Revenue generation',
        c: 'Fair access while protecting system stability',
        d: 'Quota allocation preventing abuse',
        mmr: 365,
        tags: ["rate-limiting", "api", "fairness"]
    },
    {
        question: 'How should system health checks be designed?',
        a: 'Tiered checks reflecting actual dependency health with appropriate timeouts and meaningful status reporting',
        b: 'Full integration tests',
        c: 'Tiered checks reflecting actual dependency health',
        d: 'Shallow and deep checks with circuit breakers',
        mmr: 370,
        tags: ["health-checks", "monitoring", "design"]
    },
    {
        question: 'What is the most effective way to build technical credibility?',
        a: 'Consistent delivery, helping others succeed, transparent communication, and demonstrating sound judgment repeatedly',
        b: 'Years of experience',
        c: 'Consistent delivery and helping others succeed',
        d: 'Track record of results and good decisions',
        mmr: 360,
        tags: ["credibility", "influence", "leadership"]
    },
    {
        question: 'How should data retention policies be determined?',
        a: 'Balance compliance requirements, storage costs, analytical value, and operational complexity comprehensively',
        b: 'Minimal retention',
        c: 'Balance compliance, cost, and analytical value',
        d: 'Legal requirements with business needs',
        mmr: 365,
        tags: ["data-retention", "compliance", "cost"]
    },
    {
        question: 'What is the primary goal of architecture review processes?',
        a: 'Knowledge sharing, identifying risks early, improving design quality, and elevating technical capabilities',
        b: 'Ensuring compliance',
        c: 'Knowledge sharing and identifying risks early',
        d: 'Learning and risk mitigation',
        mmr: 370,
        tags: ["architecture-review", "collaboration", "quality"]
    },
    {
        question: 'How should platform evolution be balanced with customer needs?',
        a: 'Strategic roadmap informed by customer feedback with clear prioritization and transparent communication',
        b: 'Platform vision',
        c: 'Strategic roadmap informed by customer feedback',
        d: 'Vision balanced with user requirements',
        mmr: 365,
        tags: ["platform", "evolution", "customers"]
    },
    {
        question: 'What is the key to effective root cause analysis?',
        a: 'Understanding systemic factors, contributing conditions, organizational patterns, and learning opportunities',
        b: 'Identifying human error',
        c: 'Understanding systemic factors and contributing conditions',
        d: 'Five whys to underlying causes',
        mmr: 370,
        tags: ["rca", "incidents", "learning"]
    },
    {
        question: 'How should engineering standards balance consistency with innovation?',
        a: 'Standards for commodity concerns, flexibility for differentiation, with clear rationale and review process',
        b: 'Total flexibility',
        c: 'Standards for commodity, flexibility for differentiation',
        d: 'Paved roads for common paths',
        mmr: 365,
        tags: ["standards", "innovation", "balance"]
    },
    {
        question: 'What is the most important factor in service boundary design?',
        a: 'Domain boundaries, change patterns, team organization, and minimizing cross-service transaction complexity',
        b: 'Team size only',
        c: 'Domain boundaries and change patterns',
        d: 'Bounded contexts and team ownership',
        mmr: 375,
        tags: ["service-boundaries", "ddd", "architecture"]
    },
    {
        question: 'How should system complexity be measured?',
        a: 'Coupling, cognitive load, operational burden, and difficulty of making safe changes across the system',
        b: 'Number of services',
        c: 'Coupling, cognitive load, and operational burden',
        d: 'Cyclomatic complexity and dependencies',
        mmr: 370,
        tags: ["complexity", "metrics", "measurement"]
    },
    {
        question: 'What is the primary consideration in designing audit logging?',
        a: 'Balance compliance needs with storage costs, privacy requirements, and operational overhead sustainably',
        b: 'Minimal logging',
        c: 'Balance compliance needs with storage costs and privacy',
        d: 'Regulatory requirements with data protection',
        mmr: 365,
        tags: ["audit-logging", "compliance", "privacy"]
    },
    {
        question: 'How should technical strategy respond to competitive threats?',
        a: 'Maintain strategic focus while adapting tactics, learning from competition, and doubling down on differentiation',
        b: 'Ignore competition',
        c: 'Maintain strategic focus while adapting tactics',
        d: 'Hold vision while adjusting execution',
        mmr: 370,
        tags: ["strategy", "competition", "adaptation"]
    },
    {
        question: 'What is the key to maintaining system quality under pressure?',
        a: 'Strong engineering culture, automated guardrails, clear quality standards, and systemic support mechanisms',
        b: 'More testing only',
        c: 'Strong engineering culture and automated guardrails',
        d: 'Quality built into process not inspected in',
        mmr: 375,
        tags: ["quality", "culture", "pressure"]
    },
    {
        question: 'How should staff engineers spend their time?',
        a: 'Balance of technical work, mentorship, strategic influence, and multiplying impact across organization',
        b: 'Meetings only',
        c: 'Balance of technical work, mentorship, and strategic influence',
        d: 'Leverage through others and systems',
        mmr: 360,
        tags: ["time-management", "staff-engineer", "priorities"]
    },
    {
        question: 'What is the most effective approach to preventing production incidents?',
        a: 'Defense in depth with multiple failure prevention layers, continuous improvement, and learning culture',
        b: 'Change management',
        c: 'Defense in depth with multiple failure prevention layers',
        d: 'Redundancy and progressive rollout',
        mmr: 375,
        tags: ["prevention", "incidents", "reliability"]
    },
    {
        question: 'How should platform maturity be assessed?',
        a: 'Self-service capability, operational stability, adoption rate, and strategic value delivered to customers',
        b: 'Adoption rate only',
        c: 'Self-service capability and operational stability',
        d: 'Developer experience and reliability metrics',
        mmr: 370,
        tags: ["platform", "maturity", "assessment"]
    },
    {
        question: 'What is the primary challenge in global system design?',
        a: 'Balancing local requirements with global consistency while managing latency and compliance constraints',
        b: 'Timezones only',
        c: 'Balancing local requirements with global consistency',
        d: 'Data sovereignty with unified experience',
        mmr: 380,
        tags: ["global", "architecture", "complexity"]
    },
    {
        question: 'How should engineering values be reinforced?',
        a: 'Consistently applied in decisions, recognition, hiring, and promotion with visible leadership commitment',
        b: 'Annual reviews',
        c: 'Consistently applied in decisions and recognition',
        d: 'Modeled in actions and rewarded explicitly',
        mmr: 365,
        tags: ["values", "culture", "reinforcement"]
    },
    {
        question: 'What is the key to sustainable technical excellence?',
        a: 'Systems that make excellence easy, sustainable, rewarding, and the natural path of least resistance',
        b: 'Great engineers',
        c: 'Systems that make excellence easy and sustainable',
        d: 'Pit of success not path to failure',
        mmr: 370,
        tags: ["excellence", "sustainability", "systems-thinking"]
    }
];

export default staffDevQuestions;
