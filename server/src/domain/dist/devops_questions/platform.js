"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
exports.default = platformQuestions;
