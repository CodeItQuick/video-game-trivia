# DevOps & Cloud Quiz (QUIZ-011 + QUIZ-019) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a DevOps & Cloud quiz covering CI/CD, Kubernetes, cloud platforms, IaC, observability, and incident management — with 40 domain questions, a `DevOpsQuestioner`, factory wiring, and a full frontend quiz entry.

**Architecture:** `DevOpsQuestioner extends TieredQuestioner` (the same base class used by `Questioner` and `SystemDesignQuestioner`). Four question data files feed it. `QuestionerFactory` gains a `'devops'` branch. The frontend follows the registry-driven pattern established by the developer and system-design quizzes: definition file + `GameOver.vue` + `Statistics.vue` + one line in `quiz-registry.ts`.

**Tech Stack:** TypeScript 5, Vitest 4 (domain), Node.js CJS (server), Vue 3, Tailwind CSS, Vitest + Vue Test Utils (frontend)

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `domain/src/devops_questions/rookie.ts` | 10 easy-tier questions (MMR 250) |
| Create | `domain/src/devops_questions/sre.ts` | 10 medium-tier questions (MMR 300) |
| Create | `domain/src/devops_questions/platform.ts` | 10 hard-tier questions (MMR 350) |
| Create | `domain/src/devops_questions/staff.ts` | 10 extreme-tier questions (MMR 400) |
| Create | `domain/src/devops-questioner.ts` | Thin subclass of `TieredQuestioner` |
| Modify | `domain/src/questioner-factory.ts` | Add `'devops'` branch |
| Modify | `domain/tests/questioner-factory.test.ts` | Two new devops factory tests |
| Create | `frontend/src/quizzes/devops/devops-quiz.definition.ts` | Quiz metadata |
| Create | `frontend/src/quizzes/devops/GameOver.vue` | SRE-style rank display |
| Create | `frontend/src/quizzes/devops/Statistics.vue` | Difficulty + tag breakdown |
| Modify | `frontend/src/quiz-registry/quiz-registry.ts` | Register as 4th quiz |
| Modify | `frontend/test/features/lobby/GameLobby.test.ts` | Button count 3→4, devops tests |

> **Build note:** Domain tests run directly against TypeScript via vitest — no build needed. After domain tasks pass, run `npm run build` in `domain/` before verifying server tests.

---

## Task 1: Create the four DevOps question data files

**Files:**
- Create: `domain/src/devops_questions/rookie.ts`
- Create: `domain/src/devops_questions/sre.ts`
- Create: `domain/src/devops_questions/platform.ts`
- Create: `domain/src/devops_questions/staff.ts`

No new tests — these are data files exercised indirectly by the questioner in Task 2.

- [ ] **Step 1: Create `domain/src/devops_questions/rookie.ts`**

```typescript
const rookieQuestions = [
    {
        question: 'What is the primary purpose of a CI/CD pipeline?',
        a: 'To manage cloud infrastructure provisioning',
        b: 'To store and version control application source code',
        c: 'To automate building, testing, and deploying code so changes reach production reliably and quickly',
        d: 'To automatically build and test code changes before they are merged',
        e: 'To monitor application performance in production',
        f: 'To enforce code style and formatting rules',
        mmr: 250,
        tags: ['CI/CD']
    },
    {
        question: 'What is a Docker container?',
        a: 'A virtual machine that runs a full operating system',
        b: 'A cloud service for deploying applications without managing servers',
        c: 'A lightweight, isolated runtime environment that packages an application and its dependencies together',
        d: 'A portable unit that bundles code with its dependencies so it runs consistently across environments',
        e: 'A tool for orchestrating multiple services across a cluster',
        f: 'A network namespace that isolates traffic between services',
        mmr: 250,
        tags: ['Containerization']
    },
    {
        question: 'What does Infrastructure as Code (IaC) mean?',
        a: 'Writing application code that runs on cloud infrastructure',
        b: 'Using a graphical interface to configure cloud resources',
        c: 'Managing and provisioning infrastructure through machine-readable configuration files rather than manual processes',
        d: 'Defining servers, networks, and services in version-controlled files so infrastructure can be reproduced consistently',
        e: 'Embedding infrastructure logic directly inside application source code',
        f: 'Automatically scaling infrastructure based on application load',
        mmr: 250,
        tags: ['IaC']
    },
    {
        question: 'What is the difference between continuous delivery and continuous deployment?',
        a: 'Continuous delivery deploys to production automatically; continuous deployment requires manual approval',
        b: 'They are two names for the same practice',
        c: 'Continuous delivery ensures code is always in a deployable state with manual production approval; continuous deployment automatically releases every passing change to production',
        d: 'Continuous delivery stops at a staging environment; continuous deployment pushes to production without human intervention',
        e: 'Continuous deployment requires more tests than continuous delivery',
        f: 'Continuous delivery only applies to backend services; continuous deployment applies to all components',
        mmr: 250,
        tags: ['CI/CD']
    },
    {
        question: 'What is a cloud region?',
        a: 'A group of servers within a single data centre',
        b: 'A pricing zone used by cloud providers to charge different rates',
        c: 'A geographically distinct area where a cloud provider operates clusters of data centres',
        d: 'A physical location containing multiple availability zones used to deploy resources close to users',
        e: 'A network boundary that separates public and private cloud resources',
        f: 'A set of cloud services available only in specific countries',
        mmr: 250,
        tags: ['Cloud Native']
    },
    {
        question: 'What is the purpose of a load balancer in a cloud deployment?',
        a: 'To encrypt traffic between services',
        b: 'To store application state across multiple instances',
        c: 'To distribute incoming requests across multiple instances so no single server becomes a bottleneck',
        d: 'To route traffic evenly across healthy backend instances and remove unhealthy ones automatically',
        e: 'To cache responses and reduce latency for end users',
        f: 'To compress and optimise network traffic between services',
        mmr: 250,
        tags: ['Cloud Native']
    },
    {
        question: 'What is a Dockerfile?',
        a: 'A configuration file for orchestrating multiple containers',
        b: 'A network policy that controls container-to-container communication',
        c: 'A text file with instructions for building a Docker image, defining the base image, dependencies, and startup command',
        d: 'A script that defines how to assemble a container image layer by layer',
        e: 'A manifest that describes how many container replicas to run',
        f: 'A security policy that restricts what a container can access on the host',
        mmr: 250,
        tags: ['Containerization']
    },
    {
        question: 'What does an availability zone provide in cloud architecture?',
        a: 'A separate billing account for isolating costs',
        b: 'A dedicated network segment for private communication',
        c: 'An isolated location within a region with independent power and networking, enabling fault isolation and high availability',
        d: 'A physically separate data centre within a region so failures in one zone do not affect others',
        e: 'A geographic boundary used for data residency compliance',
        f: 'A dedicated set of resources reserved for a single customer',
        mmr: 250,
        tags: ['Cloud Native']
    },
    {
        question: 'What is the primary role of a version control system in a CI/CD workflow?',
        a: 'To enforce code formatting and style rules automatically',
        b: 'To deploy application code to production environments',
        c: 'To track changes to code over time, enabling collaboration, history, branching, and triggering automated pipelines on each commit',
        d: 'To serve as the source of truth for code changes and trigger pipeline runs on new commits or pull requests',
        e: 'To manage secrets and credentials used during deployment',
        f: 'To store build artefacts and container images',
        mmr: 250,
        tags: ['CI/CD']
    },
    {
        question: 'What is the difference between a virtual machine and a container?',
        a: 'Containers are slower than virtual machines because they share the host kernel',
        b: 'Virtual machines are always more secure than containers',
        c: 'A virtual machine emulates a full OS with its own kernel; a container shares the host kernel and isolates only the application process, making it lighter and faster to start',
        d: 'VMs virtualise hardware including the OS; containers virtualise only the application layer on top of the host OS kernel',
        e: 'Containers require a hypervisor; virtual machines do not',
        f: 'Virtual machines are only used on-premise; containers are only used in the cloud',
        mmr: 250,
        tags: ['Containerization']
    }
];

export default rookieQuestions;
```

- [ ] **Step 2: Create `domain/src/devops_questions/sre.ts`**

```typescript
const sreQuestions = [
    {
        question: 'What is a Kubernetes Pod?',
        a: 'A virtual machine running inside a Kubernetes cluster',
        b: 'A named group of related Kubernetes namespaces',
        c: 'The smallest deployable unit in Kubernetes — one or more containers that share network and storage and are always scheduled together',
        d: 'A group of co-located containers that share an IP address and can communicate via localhost',
        e: 'A Kubernetes resource that manages rolling updates for stateless applications',
        f: 'A load balancer that distributes traffic across container replicas',
        mmr: 300,
        tags: ['Kubernetes']
    },
    {
        question: 'What is the difference between a Kubernetes Deployment and a StatefulSet?',
        a: 'Deployments are for containers; StatefulSets are for virtual machines',
        b: 'StatefulSets can only run one replica; Deployments can run many',
        c: 'A Deployment manages stateless pods with interchangeable identities; a StatefulSet provides stable network identities and ordered startup/shutdown for stateful workloads like databases',
        d: 'Deployments treat pods as interchangeable; StatefulSets give each pod a stable hostname and persistent volume that survives rescheduling',
        e: 'StatefulSets automatically handle database migrations; Deployments do not',
        f: 'Deployments require persistent storage; StatefulSets use ephemeral storage',
        mmr: 300,
        tags: ['Kubernetes']
    },
    {
        question: 'What is Terraform and what problem does it solve?',
        a: 'A container orchestration platform that competes with Kubernetes',
        b: 'A monitoring tool that tracks infrastructure drift from its desired state',
        c: 'An open-source IaC tool that lets you define cloud infrastructure in declarative configuration files and apply changes idempotently across providers',
        d: 'A tool for declaring infrastructure in code and managing its full lifecycle — create, update, destroy — across AWS, GCP, Azure, and other providers',
        e: 'A CI/CD tool that automates deployment pipelines for cloud applications',
        f: 'A cloud-agnostic runtime that runs containerised workloads without Kubernetes',
        mmr: 300,
        tags: ['IaC']
    },
    {
        question: 'What is the difference between a Kubernetes Service of type ClusterIP and NodePort?',
        a: 'ClusterIP is for stateless apps; NodePort is for stateful apps',
        b: 'NodePort exposes the service on a random port inside the cluster only',
        c: 'ClusterIP exposes the service only within the cluster on an internal IP; NodePort additionally exposes it on a static port on every node\'s IP, making it reachable from outside the cluster',
        d: 'ClusterIP gives an internal virtual IP accessible only within the cluster; NodePort opens a port on each node so external traffic can reach the service',
        e: 'NodePort is required for services that use HTTP/HTTPS; ClusterIP is for TCP services',
        f: 'ClusterIP requires an Ingress controller; NodePort does not',
        mmr: 300,
        tags: ['Kubernetes']
    },
    {
        question: 'What is observability and how does it differ from monitoring?',
        a: 'Observability and monitoring are two terms for the same practice',
        b: 'Monitoring is proactive; observability is reactive to known failures',
        c: 'Monitoring tracks predefined metrics against known failure modes; observability is the ability to infer the internal state of a system from its external outputs (metrics, logs, traces) including unknown failure modes',
        d: 'Monitoring alerts on known conditions; observability enables you to ask arbitrary questions about system behaviour without predicting failure modes in advance',
        e: 'Observability only applies to distributed systems; monitoring applies to all systems',
        f: 'Monitoring uses structured logs; observability relies exclusively on metrics',
        mmr: 300,
        tags: ['Observability']
    },
    {
        question: 'What is the purpose of a Kubernetes ConfigMap?',
        a: 'To store encrypted secrets like API keys and passwords',
        b: 'To define resource limits for containers in a pod',
        c: 'To store non-sensitive configuration data as key-value pairs that can be injected into pods as environment variables or mounted as files',
        d: 'To externalise application configuration from container images so the same image can run in different environments without rebuilding',
        e: 'To define network policies that control traffic between pods',
        f: 'To map DNS names to service endpoints within the cluster',
        mmr: 300,
        tags: ['Kubernetes']
    },
    {
        question: 'What is the three pillars of observability?',
        a: 'Alerting, dashboards, and runbooks',
        b: 'CPU, memory, and network metrics',
        c: 'Metrics, logs, and traces — each providing a different view of system behaviour that together enable full observability',
        d: 'Metrics (aggregated measurements), logs (timestamped event records), and distributed traces (request flows across services)',
        e: 'Uptime, latency, and error rate',
        f: 'Health checks, synthetic monitoring, and anomaly detection',
        mmr: 300,
        tags: ['Observability']
    },
    {
        question: 'What is a Helm chart?',
        a: 'A Kubernetes resource that manages rolling updates for deployments',
        b: 'A graphical dashboard for visualising Kubernetes cluster metrics',
        c: 'A package of pre-configured Kubernetes resource manifests that can be templated, versioned, and deployed as a unit',
        d: 'A templated collection of Kubernetes YAML files bundled as a versioned package that can be installed, upgraded, and rolled back with a single command',
        e: 'A policy engine that validates Kubernetes manifests before they are applied',
        f: 'A service mesh configuration format for managing inter-pod traffic',
        mmr: 300,
        tags: ['Kubernetes']
    },
    {
        question: 'What is the purpose of blue-green deployment?',
        a: 'To deploy to production and staging simultaneously with shared traffic',
        b: 'To gradually shift traffic from one version to another based on user segments',
        c: 'To maintain two identical production environments (blue and green) and switch traffic instantly between them, enabling zero-downtime deployments and instant rollback',
        d: 'To run two production environments side-by-side and cut over traffic atomically, so rollback means switching back to the idle environment rather than redeploying',
        e: 'To test new features with a small percentage of users before full rollout',
        f: 'To deploy the same version across multiple cloud providers simultaneously',
        mmr: 300,
        tags: ['CI/CD']
    },
    {
        question: 'What is a Kubernetes Horizontal Pod Autoscaler (HPA)?',
        a: 'A controller that automatically provisions new nodes when the cluster runs out of capacity',
        b: 'A resource that limits the maximum CPU a pod can consume',
        c: 'A controller that automatically scales the number of pod replicas up or down based on observed metrics such as CPU utilisation or custom application metrics',
        d: 'A Kubernetes resource that adjusts pod replica count based on CPU, memory, or custom metrics to match current demand',
        e: 'A scheduler plugin that balances pods evenly across nodes',
        f: 'A resource that vertically scales individual pods by increasing their CPU and memory limits',
        mmr: 300,
        tags: ['Kubernetes']
    }
];

export default sreQuestions;
```

- [ ] **Step 3: Create `domain/src/devops_questions/platform.ts`**

```typescript
const platformQuestions = [
    {
        question: 'What are SLIs, SLOs, and SLAs and how do they relate?',
        a: 'They are three names for the same service reliability metric',
        b: 'SLAs are internal targets; SLOs are customer-facing commitments; SLIs are measured values',
        c: 'An SLI is the measured metric (e.g. request success rate); an SLO is the internal reliability target for that metric; an SLA is the contractual commitment to customers with consequences for breach',
        d: 'SLIs measure actual behaviour, SLOs set the internal reliability bar, and SLAs are the external agreements — SLOs should be stricter than SLAs to leave an error budget buffer',
        e: 'SLAs define what to measure; SLOs define the measurement method; SLIs define the customer commitment',
        f: 'SLIs and SLOs are equivalent; SLAs only apply to enterprise contracts',
        mmr: 350,
        tags: ['SRE', 'Observability']
    },
    {
        question: 'What is an error budget in SRE practice?',
        a: 'A financial reserve set aside to pay for incident response costs',
        b: 'The number of bugs a team is allowed to ship per quarter',
        c: 'The allowable amount of unreliability derived from an SLO — the gap between 100% and the SLO target — that teams can spend on risky changes before reliability is impacted',
        d: '100% minus the SLO: the portion of downtime or errors a service is permitted before breaching its reliability target, used to balance innovation velocity against stability',
        e: 'The maximum number of incidents a team can have before going on-call rotation',
        f: 'A budget allocated to buying observability tooling and monitoring infrastructure',
        mmr: 350,
        tags: ['SRE']
    },
    {
        question: 'What is the difference between a canary deployment and a blue-green deployment?',
        a: 'Canary deployments require two identical environments; blue-green does not',
        b: 'Blue-green gradually shifts traffic; canary switches all traffic at once',
        c: 'A canary deployment routes a small percentage of traffic to the new version to validate it before full rollout; blue-green maintains two full environments and switches traffic entirely at once',
        d: 'Canary releases expose a fraction of users to the new version progressively; blue-green cuts over 100% of traffic instantly between two full-size environments',
        e: 'Canary deployments are only used for database migrations; blue-green for application changes',
        f: 'Blue-green requires feature flags; canary deployments use DNS-based traffic shifting',
        mmr: 350,
        tags: ['CI/CD']
    },
    {
        question: 'What is the purpose of a service mesh like Istio or Linkerd?',
        a: 'To replace Kubernetes as the container orchestration layer',
        b: 'To provide a graphical interface for managing microservice deployments',
        c: 'To handle cross-cutting concerns for service-to-service communication — mTLS, traffic management, observability, and retries — without changing application code',
        d: 'A sidecar-based infrastructure layer that provides mutual TLS, circuit breaking, traffic shifting, and distributed tracing for all inter-service calls transparently',
        e: 'To act as an API gateway for external traffic entering the cluster',
        f: 'To enforce resource limits and scheduling policies across the cluster',
        mmr: 350,
        tags: ['Kubernetes', 'Observability']
    },
    {
        question: 'What is a post-mortem (or incident retrospective) and what makes it effective?',
        a: 'A disciplinary process for engineers who caused an incident',
        b: 'A real-time document written during an incident to track remediation steps',
        c: 'A blameless structured analysis of an incident that identifies contributing factors, establishes a timeline, and produces actionable follow-up items to prevent recurrence',
        d: 'A blameless review that focuses on systemic causes rather than individual mistakes, documents the timeline and impact, and commits to specific improvements with owners and due dates',
        e: 'A customer communication sent after an outage explaining what went wrong',
        f: 'A process for deciding whether to roll back or push forward after a failed deployment',
        mmr: 350,
        tags: ['Incident Management']
    },
    {
        question: 'What is GitOps and how does it differ from traditional deployment pipelines?',
        a: 'GitOps is a deployment strategy that uses GitHub Actions as the only CI/CD tool',
        b: 'GitOps requires all infrastructure to be hosted on GitHub',
        c: 'GitOps uses a Git repository as the single source of truth for both application and infrastructure state; a reconciliation loop continuously syncs the live environment to match the declared state in Git',
        d: 'GitOps declares desired state in Git and uses an operator (e.g. ArgoCD or Flux) to reconcile the cluster toward that state — pull-based rather than push-based, with Git history as the full audit trail',
        e: 'GitOps eliminates the need for Kubernetes by using Git branches as deployment environments',
        f: 'GitOps requires all deployments to be triggered manually via pull request approval',
        mmr: 350,
        tags: ['CI/CD', 'IaC']
    },
    {
        question: 'What is the difference between a Kubernetes Ingress and a Service of type LoadBalancer?',
        a: 'LoadBalancer services only work with HTTP traffic; Ingress handles all TCP traffic',
        b: 'Ingress is deprecated in favour of LoadBalancer services in modern Kubernetes',
        c: 'A LoadBalancer service provisions a cloud load balancer per service (expensive at scale); an Ingress uses a single load balancer with routing rules to direct traffic to multiple services based on host or path',
        d: 'LoadBalancer creates one cloud LB per service; Ingress routes HTTP/HTTPS traffic from a single entry point to multiple backend services using host and path rules',
        e: 'Ingress can only route to services within the same namespace',
        f: 'LoadBalancer services require a service mesh; Ingress does not',
        mmr: 350,
        tags: ['Kubernetes']
    },
    {
        question: 'What is distributed tracing and why is it important in microservices?',
        a: 'A technique for profiling CPU and memory usage across all services simultaneously',
        b: 'A method for aggregating logs from multiple services into a single stream',
        c: 'A technique for tracking a single request as it flows through multiple services, capturing timing and context at each hop to diagnose latency and errors in distributed systems',
        d: 'Distributed tracing follows a request end-to-end across services using a shared trace ID, making it possible to see which service caused a latency spike or error in a complex call graph',
        e: 'A security audit trail that records which user made which API calls across services',
        f: 'A testing technique for running integration tests against all services simultaneously',
        mmr: 350,
        tags: ['Observability']
    },
    {
        question: 'What is immutable infrastructure and why is it preferred in modern deployments?',
        a: 'Infrastructure that cannot be changed after provisioning — requires a full rebuild for any change',
        b: 'Infrastructure managed exclusively by a single cloud provider with no portability',
        c: 'An approach where infrastructure components are never modified in place; instead, changes produce new versions that replace old ones, eliminating configuration drift and making deployments fully reproducible',
        d: 'Rather than patching running servers, new images are built for every change and deployed to replace old instances — this prevents drift, makes rollback trivial, and keeps environments identical across stages',
        e: 'Infrastructure that is permanently locked and cannot be decommissioned',
        f: 'A compliance requirement that prevents engineers from modifying production servers directly',
        mmr: 350,
        tags: ['IaC', 'Cloud Native']
    },
    {
        question: 'What is the purpose of a dead letter queue (DLQ) in cloud messaging systems?',
        a: 'A queue used exclusively for priority messages that must be processed first',
        b: 'A temporary buffer for messages waiting to be processed by a slow consumer',
        c: 'A queue that captures messages that could not be processed successfully after the maximum number of retries, enabling investigation and reprocessing without losing the original message',
        d: 'A sidecar queue where failed messages are moved after exhausting retry attempts so they can be analysed and redriven without blocking the main queue',
        e: 'A queue used for archiving messages after they have been successfully processed',
        f: 'A queue that stores messages from decommissioned services for audit purposes',
        mmr: 350,
        tags: ['Cloud Native']
    }
];

export default platformQuestions;
```

- [ ] **Step 4: Create `domain/src/devops_questions/staff.ts`**

```typescript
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

export default staffQuestions;
```

- [ ] **Step 5: Run domain tests to verify nothing broke**

```bash
cd domain && npx vitest run
```

Expected: 56 tests PASS (question files are data only — no new tests added here)

- [ ] **Step 6: Commit**

```bash
git add domain/src/devops_questions/
git commit -m "feat: add 40 DevOps & Cloud questions across four tiers (QUIZ-011)"
```

---

## Task 2: Create `DevOpsQuestioner`, update factory and factory tests

**Files:**
- Create: `domain/src/devops-questioner.ts`
- Modify: `domain/src/questioner-factory.ts`
- Modify: `domain/tests/questioner-factory.test.ts`

- [ ] **Step 1: Add two failing factory tests**

In `domain/tests/questioner-factory.test.ts`, add the import at the top:

```typescript
import { DevOpsQuestioner } from '../src/devops-questioner.js';
```

Add these two tests inside the `describe` block (after the system-design tests):

```typescript
    it('creates a DevOpsQuestioner for devops type', () => {
        const q = QuestionerFactory.create('devops');
        expect(q).toBeInstanceOf(DevOpsQuestioner);
    });

    it('devops questioner has totalQuestionsNeeded of 10', () => {
        const q = QuestionerFactory.create('devops');
        expect(q.totalQuestionsNeeded).toBe(10);
    });
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
cd domain && npx vitest run tests/questioner-factory.test.ts
```

Expected: FAIL — `Cannot find module '../src/devops-questioner.js'`

- [ ] **Step 3: Create `domain/src/devops-questioner.ts`**

```typescript
import { TieredQuestioner } from './tiered-questioner.js';
import rookieQuestions from './devops_questions/rookie.js';
import sreQuestions from './devops_questions/sre.js';
import platformQuestions from './devops_questions/platform.js';
import staffQuestions from './devops_questions/staff.js';

export class DevOpsQuestioner extends TieredQuestioner {
    constructor() {
        super(rookieQuestions, sreQuestions, platformQuestions, staffQuestions, {
            easy:    'The category is DevOps (Rookie)',
            medium:  'The category is DevOps (SRE)',
            hard:    'The category is DevOps (Platform Engineer)',
            extreme: 'The category is DevOps (Staff Platform Engineer)'
        });
    }
}
```

- [ ] **Step 4: Update `domain/src/questioner-factory.ts`**

```typescript
import { IQuestioner } from './questioner-interface.js';
import { Questioner } from './questioner.js';
import { MBTIQuestioner } from './mbti-questioner.js';
import { SystemDesignQuestioner } from './system-design-questioner.js';
import { DevOpsQuestioner } from './devops-questioner.js';

export type QuestionerType = string;

export class QuestionerFactory {
    static create(questionerType: QuestionerType): IQuestioner {
        if (questionerType === 'mbti') return new MBTIQuestioner();
        if (questionerType === 'system-design') return new SystemDesignQuestioner();
        if (questionerType === 'devops') return new DevOpsQuestioner();
        return new Questioner();
    }
}
```

- [ ] **Step 5: Run all domain tests**

```bash
cd domain && npx vitest run
```

Expected: 58 tests PASS (56 existing + 2 new factory tests)

- [ ] **Step 6: Build domain and run server tests**

```bash
cd domain && npm run build && cd ../server && npx vitest run
```

Expected: build exits 0, 35 server tests PASS

- [ ] **Step 7: Commit**

```bash
git add domain/src/devops-questioner.ts domain/src/questioner-factory.ts domain/tests/questioner-factory.test.ts server/src/domain/dist/
git commit -m "feat: add DevOpsQuestioner and wire into QuestionerFactory (QUIZ-011)"
```

---

## Task 3: Update lobby tests for the DevOps button (TDD)

**Files:**
- Modify: `frontend/test/features/lobby/GameLobby.test.ts`

- [ ] **Step 1: Update the button-count assertion from 3 to 4**

In `frontend/test/features/lobby/GameLobby.test.ts`, find:

```typescript
  it('renders the quiz selection buttons when gameInstance is false', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.findAll('button')).toHaveLength(3);
  });
```

Replace with:

```typescript
  it('renders the quiz selection buttons when gameInstance is false', () => {
    const wrapper = mountLobby(false);
    expect(wrapper.findAll('button')).toHaveLength(4);
  });
```

- [ ] **Step 2: Add a render test for the DevOps button**

After the existing System Design button render test, add:

```typescript
  it('renders the DevOps & Cloud Quiz button', () => {
    const wrapper = mountLobby(false);
    const buttons = wrapper.findAll('button');
    expect(buttons.some(b => b.text().includes('DevOps & Cloud Quiz'))).toBe(true);
  });
```

- [ ] **Step 3: Add fetch and emit tests for button[3]**

After the existing system-design fetch tests, add:

```typescript
  it('calls fetch when the devops button is clicked', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[3]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledOnce();
  });

  it('calls fetch with the devops questioner_type param', async () => {
    const wrapper = mountLobby();
    await wrapper.findAll('button')[3]?.trigger('click');
    await flushPromises();
    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      `${HOST}/api/?questioner_type=devops`,
    );
  });
```

In the `'GameLobby – gameCreated event on successful backend response'` describe block, add:

```typescript
  it('emits gameCreated with questionerType "devops" when the devops button is clicked', async () => {
    mockFetchSuccess('session-dv');
    const wrapper = mountLobby();
    await wrapper.findAll('button')[3]?.trigger('click');
    await flushPromises();
    const [, questionerType] = wrapper.emitted('gameCreated')![0] as [string, string];
    expect(questionerType).toBe('devops');
  });
```

- [ ] **Step 4: Run tests to verify they fail**

```bash
cd frontend && npm test
```

Expected: FAIL — `expected 3 to equal 4` and the new devops tests fail (button[3] doesn't exist yet)

- [ ] **Step 5: Commit**

```bash
git add frontend/test/features/lobby/GameLobby.test.ts
git commit -m "test: update lobby tests for DevOps & Cloud Quiz button"
```

---

## Task 4: Create the DevOps frontend quiz files and register them

**Files:**
- Create: `frontend/src/quizzes/devops/devops-quiz.definition.ts`
- Create: `frontend/src/quizzes/devops/GameOver.vue`
- Create: `frontend/src/quizzes/devops/Statistics.vue`
- Modify: `frontend/src/quiz-registry/quiz-registry.ts`
- Modify: `frontend/test/features/game-over/Statistics.test.ts`

- [ ] **Step 1: Create the definition file**

Create `frontend/src/quizzes/devops/devops-quiz.definition.ts`:

```typescript
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import DevOpsGameOver from './GameOver.vue';
import DevOpsStatistics from './Statistics.vue';

export const devopsQuizDefinition: QuizDefinition = {
  id: 'devops',
  label: 'DevOps & Cloud Quiz',
  emoji: '☁️',
  buttonColor: 'bg-orange-600 hover:bg-orange-700 focus:bg-orange-700',
  totalQuestions: 10,
  questionerType: 'devops',
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 6,
  gameOverComponent: DevOpsGameOver,
  statisticsComponent: DevOpsStatistics,
};
```

- [ ] **Step 2: Create `GameOver.vue`**

Create `frontend/src/quizzes/devops/GameOver.vue`:

```vue
<script setup lang="ts">
const props = defineProps<{
  finalMmr: number;
}>();

const getRankName = (mmr: number): string => {
  if (mmr < 2000) return 'On-Call Rookie';
  if (mmr < 2500) return 'Site Reliability Engineer';
  if (mmr < 3000) return 'Senior SRE';
  if (mmr < 3500) return 'Platform Engineer';
  if (mmr < 4000) return 'Staff Platform Engineer';
  return '🔥 Reliability Legend';
};
</script>

<template>
  <div>
    <p class="text-xl my-4">You completed the DevOps & Cloud Quiz by answering 10 questions!</p>

    <div class="my-8 p-6 bg-white bg-opacity-5 rounded-lg">
      <p class="text-base text-gray-400 mb-2">Your Final MMR:</p>
      <p class="text-5xl text-orange-400 font-bold my-2">{{ finalMmr }}</p>
      <p
        class="text-2xl font-bold mt-2"
        :class="{
          'text-red-400': finalMmr < 2000,
          'text-orange-400': finalMmr >= 2000 && finalMmr < 2500,
          'text-yellow-400': finalMmr >= 2500 && finalMmr < 3000,
          'text-green-400': finalMmr >= 3000 && finalMmr < 4000,
          'text-pink-400 drop-shadow-[0_0_10px_rgba(255,68,255,1)]': finalMmr >= 4000
        }"
      >
        {{ getRankName(finalMmr) }}
      </p>
    </div>
  </div>
</template>
```

- [ ] **Step 3: Create `Statistics.vue`**

Create `frontend/src/quizzes/devops/Statistics.vue`:

```vue
<script setup lang="ts">
import type { StatisticsData } from '../statistics-types';
import { getPerformanceFillClass, getPerformanceChipClass } from '../statistics-types';

defineProps<{
  stats: StatisticsData;
}>();

const getDifficultyLabel = (difficulty: string): string => {
  const labels: { [key: string]: string } = {
    easy: '🟢 Rookie',
    medium: '🟡 SRE',
    hard: '🟠 Platform Engineer',
    extreme: '🔴 Staff Platform Engineer',
  };
  return labels[difficulty] ?? difficulty;
};
</script>

<template>
  <!-- Overall Performance -->
  <section class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📈 Overall Performance</h3>
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.correctAnswers }}/{{ stats.totalAttempts }}</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Questions Answered</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div class="text-[1.75rem] font-bold text-[#61dafb]">{{ stats.accuracyRate.toFixed(1) }}%</div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Accuracy Rate</div>
      </div>
      <div class="bg-white/[0.08] rounded-lg p-4 text-center">
        <div
          :id="stats.totalMmrGained >= 0 ? 'mmr-value-positive' : 'mmr-value-negative'"
          class="text-[1.75rem] font-bold"
          :class="stats.totalMmrGained >= 0 ? 'text-[#68d391]' : 'text-[#fc8181]'"
        >
          {{ stats.totalMmrGained >= 0 ? '+' : '' }}{{ stats.totalMmrGained }}
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] mt-1">Total MMR Change</div>
      </div>
    </div>
  </section>

  <!-- Difficulty Breakdown -->
  <section v-if="stats.difficultyBreakdown" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">🎯 Performance by Difficulty</h3>
    <div class="flex flex-col gap-3">
      <div
        v-for="[difficulty, data] in Object.entries(stats.difficultyBreakdown)"
        :key="difficulty"
        class="flex flex-col gap-1"
      >
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ getDifficultyLabel(difficulty) }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ data.correct }}/{{ data.total }}</span>
        </div>
        <div class="h-[10px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(data.percentage)"
            :style="{ width: `${data.percentage}%` }"
          ></div>
        </div>
        <div class="text-[0.8rem] text-[#a0aec0] text-right">{{ data.percentage.toFixed(1) }}%</div>
      </div>
    </div>
  </section>

  <!-- Strongest Topics -->
  <section v-if="stats.strongestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">💪 Your Strongest Topics</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.strongestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out bg-[#68d391]" :style="{ width: `${topic.percentage}%` }"></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- Weakest Topics -->
  <section v-if="stats.weakestTopics.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📚 Areas for Improvement</h3>
    <div class="flex flex-col gap-3">
      <div v-for="topic in stats.weakestTopics" :key="topic.tag" class="flex flex-col gap-1">
        <div class="flex justify-between items-center">
          <span class="font-medium text-[0.95rem]">{{ topic.tag }}</span>
          <span class="text-[0.85rem] text-[#a0aec0]">{{ topic.correct }}/{{ topic.total }}</span>
        </div>
        <div class="h-[6px] bg-white/10 rounded-[5px] overflow-hidden">
          <div
            class="h-full rounded-[5px] transition-[width] duration-[400ms] ease-in-out"
            :class="getPerformanceFillClass(topic.percentage)"
            :style="{ width: `${topic.percentage}%` }"
          ></div>
        </div>
        <span class="text-[0.8rem] text-[#a0aec0] text-right">{{ topic.percentage.toFixed(0) }}%</span>
      </div>
    </div>
  </section>

  <!-- All Topics -->
  <section v-if="stats.tagPerformance.length > 0" class="bg-white/5 rounded-lg p-5">
    <h3 class="mt-0 mb-4 text-white text-[1.3rem]">📖 All Topics Covered</h3>
    <div class="flex flex-wrap gap-2">
      <div
        v-for="topic in stats.tagPerformance"
        :key="topic.tag"
        :id="`topic-chip-${topic.tag}`"
        class="flex items-center gap-[0.4rem] px-3 py-[0.3rem] rounded-full text-[0.8rem] font-medium"
        :class="getPerformanceChipClass(topic.percentage)"
      >
        <span :id="`chip-name-${topic.tag}`">{{ topic.tag }}</span>
        <span class="opacity-75">{{ topic.correct }}/{{ topic.total }}</span>
      </div>
    </div>
  </section>
</template>
```

- [ ] **Step 4: Register in `quiz-registry.ts`**

In `frontend/src/quiz-registry/quiz-registry.ts`, add the import and entry:

```typescript
import type { Component } from 'vue';
import { developerQuizDefinition } from '../quizzes/developer/developer-quiz.definition';
import { mbtiQuizDefinition } from '../quizzes/mbti/mbti-quiz.definition';
import { systemDesignQuizDefinition } from '../quizzes/system-design/system-design-quiz.definition';
import { devopsQuizDefinition } from '../quizzes/devops/devops-quiz.definition';

export interface QuizDefinition {
  id: string;
  label: string;
  emoji: string;
  buttonColor: string;
  totalQuestions: number;
  questionerType: string;
  showTags: boolean;
  answerStyle: 'multiple-choice' | 'likert';
  autoAdvance: boolean;
  answerCount: number;
  gameOverComponent: Component;
  statisticsComponent: Component;
}

export const quizRegistry: QuizDefinition[] = [
  developerQuizDefinition,
  mbtiQuizDefinition,
  systemDesignQuizDefinition,
  devopsQuizDefinition,
];
```

- [ ] **Step 5: Add `'devops'` to the Statistics test type union**

In `frontend/test/features/game-over/Statistics.test.ts`, find:

```typescript
  questionerType?: 'developer' | 'mbti' | 'system-design';
```

Replace with:

```typescript
  questionerType?: 'developer' | 'mbti' | 'system-design' | 'devops';
```

- [ ] **Step 6: Run all frontend tests**

```bash
cd frontend && npm test
```

Expected: all tests PASS (including the 4 new devops lobby tests)

- [ ] **Step 7: Run frontend build**

```bash
cd frontend && npm run build
```

Expected: exits with code 0, no TypeScript errors

- [ ] **Step 8: Commit**

```bash
git add frontend/src/quizzes/devops/ frontend/src/quiz-registry/quiz-registry.ts frontend/test/features/game-over/Statistics.test.ts
git commit -m "feat: add DevOps & Cloud Quiz to frontend (QUIZ-019)"
```
