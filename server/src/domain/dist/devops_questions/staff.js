"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        question: 'What is FinOps and what problem does it address in cloud-native organisations?',
        a: 'A financial auditing framework for verifying cloud vendor invoices',
        b: 'A tool for automatically shutting down idle cloud resources',
        c: 'A cultural practice and discipline that brings engineering, finance, and business together to optimise cloud spending while maintaining delivery velocity and reliability',
        d: 'FinOps creates shared accountability for cloud costs — engineering teams understand spend, finance teams gain real-time visibility, and the business can make informed trade-offs between cost and performance',
        e: 'A procurement strategy for negotiating lower rates with cloud providers',
        f: 'A cost-allocation model that charges cloud spend back to individual engineers',
        mmr: 400,
        tags: ['Cloud Native']
    },
    {
        question: 'What is the difference between Kubernetes resource requests and limits, and what happens when a pod exceeds its limit?',
        a: 'Requests are the maximum allowed; limits are the guaranteed minimum',
        b: 'Limits prevent a pod from being scheduled if the node cannot satisfy them',
        c: 'Requests are the guaranteed resources reserved for scheduling; limits are the maximum the container can consume — exceeding the CPU limit causes throttling, exceeding the memory limit causes the container to be OOMKilled',
        d: 'Requests tell the scheduler how much resource to reserve on a node; limits cap consumption — CPU overuse is throttled, memory overuse triggers an out-of-memory kill of the container',
        e: 'Requests and limits are identical if set to the same value and have no effect on scheduling',
        f: 'Exceeding a CPU limit causes the pod to be evicted; exceeding memory causes throttling',
        mmr: 400,
        tags: ['Kubernetes']
    },
    {
        question: 'What is chaos engineering and what is its primary goal?',
        a: 'A process for randomly deleting production services to test backup procedures',
        b: 'A testing methodology that introduces random code changes to find bugs',
        c: 'A disciplined practice of intentionally injecting failures into a system in a controlled way to validate that it can withstand turbulent conditions, building confidence in reliability',
        d: 'Proactively experimenting on a system by injecting failures (network latency, instance termination, dependency outages) in a controlled manner to uncover weaknesses before they cause unplanned outages',
        e: 'A load testing technique that simulates peak traffic by sending randomised requests',
        f: 'A security testing practice that attempts to breach system defences using random attacks',
        mmr: 400,
        tags: ['SRE', 'Incident Management']
    },
    {
        question: 'How does Kubernetes handle node failure and what are the trade-offs of different pod disruption budget configurations?',
        a: 'Kubernetes immediately terminates all pods on a failed node and requires manual rescheduling',
        b: 'Pod disruption budgets prevent any pods from being evicted during node failures',
        c: 'When a node fails, the controller manager reschedules its pods onto healthy nodes; pod disruption budgets constrain voluntary disruptions — a strict PDB ensures availability during rollingoing updates but slows drains, while a loose PDB allows faster maintenance at the cost of potential service degradation',
        d: 'Kubernetes reschedules orphaned pods automatically; PDBs set a minimum available or maximum unavailable threshold during voluntary disruptions like node drains — too strict and drains block indefinitely, too loose and updates can take down more replicas than the service tolerates',
        e: 'Kubernetes only reschedules pods if a new node is provisioned within 60 seconds of the failure',
        f: 'Pod disruption budgets only apply to StatefulSets, not Deployments',
        mmr: 400,
        tags: ['Kubernetes', 'SRE']
    },
    {
        question: 'What is the difference between active-passive and active-active multi-region architectures?',
        a: 'Active-passive serves traffic from all regions; active-active only serves from one at a time',
        b: 'Active-active requires synchronous replication; active-passive uses asynchronous replication only',
        c: 'Active-passive keeps a standby region that takes over on primary failure (lower cost, simpler, but has failover latency); active-active serves traffic from all regions simultaneously (higher availability, lower latency, but requires conflict resolution for writes)',
        d: 'In active-passive, the standby region is warm but idle — failover adds RTT for DNS propagation; in active-active, every region serves live traffic with data replication between them, requiring careful handling of cross-region write conflicts',
        e: 'Active-active is always preferable because it provides zero recovery time objective',
        f: 'Active-passive requires no data replication between regions',
        mmr: 400,
        tags: ['Cloud Native', 'SRE']
    },
    {
        question: 'What is the role of an admission controller in Kubernetes and why does it matter for platform security?',
        a: 'An admission controller manages user authentication to the Kubernetes API server',
        b: 'An admission controller schedules pods onto nodes based on resource availability',
        c: 'Admission controllers intercept API requests before objects are persisted, allowing validation and mutation — they enforce policies like preventing privileged containers, requiring resource limits, or injecting sidecars cluster-wide',
        d: 'A webhook-based mechanism that intercepts create/update/delete requests to the API server; validating admission controllers reject non-compliant resources; mutating controllers can modify them — used to enforce security baselines and operational standards at the cluster level',
        e: 'Admission controllers only apply to resources created by non-admin users',
        f: 'Admission controllers replace RBAC for access control in Kubernetes clusters',
        mmr: 400,
        tags: ['Kubernetes']
    },
    {
        question: 'What is a platform engineering team\'s primary value proposition versus a traditional DevOps team?',
        a: 'Platform engineering teams write all production code; DevOps teams only manage infrastructure',
        b: 'Platform engineering teams are responsible for incident response; DevOps teams own deployment pipelines',
        c: 'A platform engineering team builds internal developer platforms — self-service tooling, golden paths, and abstractions — that reduce cognitive load for product teams, while a traditional DevOps team focuses on specific pipelines and infrastructure operations',
        d: 'Platform engineering creates opinionated, self-service infrastructure products (paved roads) so product teams can deploy, observe, and operate services without deep infrastructure expertise — shifting from reactive ops support to proactive product thinking for internal consumers',
        e: 'Platform engineering teams own all cloud costs; DevOps teams own all code deployments',
        f: 'There is no meaningful difference — platform engineering is just a rebranding of DevOps',
        mmr: 400,
        tags: ['SRE', 'Cloud Native']
    },
    {
        question: 'How should you design an observability strategy for a system where you cannot predict all failure modes in advance?',
        a: 'Pre-define all possible failure modes and write specific alerts for each one',
        b: 'Collect only the four golden signals to keep observability overhead manageable',
        c: 'Instrument for high-cardinality data across metrics, logs, and traces so you can explore arbitrary dimensions at query time; complement with structured events that capture enough context to reconstruct what happened without knowing what to look for in advance',
        d: 'Move beyond threshold-based alerting to anomaly detection and structured, high-cardinality telemetry that lets you ask novel questions post-incident — instrument every service boundary and use sampling for traces to control volume while preserving coverage',
        e: 'Rely on vendor-managed monitoring to avoid maintaining observability infrastructure',
        f: 'Collect all logs and metrics with no filtering to ensure no failure mode is missed',
        mmr: 400,
        tags: ['Observability', 'SRE']
    },
    {
        question: 'What is the difference between RTO and RPO in disaster recovery planning?',
        a: 'RTO and RPO are two ways of measuring the same recovery objective',
        b: 'RPO is the time to recover; RTO is the amount of data loss tolerated',
        c: 'RTO (Recovery Time Objective) is the maximum acceptable time to restore service after a disaster; RPO (Recovery Point Objective) is the maximum acceptable amount of data loss measured in time',
        d: 'RTO defines how quickly you must be back online; RPO defines how far back in time you can lose data — together they drive backup frequency, replication strategy, and failover architecture choices',
        e: 'RTO applies only to database recovery; RPO applies to application recovery',
        f: 'Lower RTO always requires lower RPO in disaster recovery design',
        mmr: 400,
        tags: ['SRE', 'Incident Management']
    },
    {
        question: 'What are the trade-offs between using managed cloud services versus self-hosted open-source equivalents?',
        a: 'Managed services are always cheaper than self-hosting at any scale',
        b: 'Self-hosted open-source tools are always more secure because you control the data',
        c: 'Managed services reduce operational burden (patching, scaling, backups) but cost more and limit customisation; self-hosted gives full control and lower unit cost at scale but requires deep operational expertise and adds maintenance overhead',
        d: 'Managed services trade higher spend for reduced ops toil — patching, HA, and backup are handled by the vendor; self-hosting is cheaper per unit at high scale but you absorb all operational complexity, including on-call, upgrades, and capacity planning',
        e: 'The choice only matters for stateful services like databases, not stateless compute',
        f: 'Managed services always offer better performance than self-hosted alternatives',
        mmr: 400,
        tags: ['Cloud Native']
    }
];
exports.default = staffQuestions;
