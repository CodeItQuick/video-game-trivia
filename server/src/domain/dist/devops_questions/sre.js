"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sreQuestions = [
    {
        question: 'You need a log-shipping sidecar to see the same filesystem and localhost as your app. What do you reach for?',
        a: 'Two Deployments with a shared volume claim mounted into both',
        b: 'A namespace grouping the two workloads under one resource quota',
        c: 'One pod holding both containers, sharing its network and storage',
        d: 'Put them in the same pod so they can talk over localhost',
        e: 'A DaemonSet, so the sidecar lands on every node in the cluster',
        f: 'A Service fronting both containers so traffic reaches either one',
        mmr: 300,
        tags: ['Kubernetes', 'Fundamentals']
    },
    {
        question: 'Your Postgres pods keep coming back with new hostnames and empty volumes after a restart. What went wrong?',
        a: 'The pods were scheduled onto nodes without persistent storage attached',
        b: 'The replica count is too high for a database to tolerate safely',
        c: 'They run under a Deployment, which treats pods as interchangeable',
        d: 'A StatefulSet was needed to pin identity across rescheduling',
        e: 'The database migrations never ran, so the volumes appear empty',
        f: 'Ephemeral storage was requested where persistent storage was required',
        mmr: 300,
        tags: ['Kubernetes', 'Reliability']
    },
    {
        question: 'What is Terraform and what problem does it solve?',
        a: 'A container orchestration platform positioned as a competitor to Kubernetes',
        b: 'A monitoring tool that reports when infrastructure drifts from its desired state',
        c: 'An IaC tool declaring cloud infrastructure and applying changes idempotently',
        d: 'A way to define infrastructure in code and manage its lifecycle',
        e: 'A CI/CD tool that automates deployment pipelines for cloud applications',
        f: 'A cloud-agnostic runtime for containerised workloads that replaces Kubernetes',
        mmr: 300,
        tags: ['IaC', 'Fundamentals']
    },
    {
        question: 'An internal API should be reachable by other pods but never from the public internet. Which Service type?',
        a: 'NodePort, restricted afterwards by a firewall rule on each node',
        b: 'LoadBalancer, with the cloud load balancer marked as internal',
        c: 'ClusterIP — an internal virtual IP, unreachable from outside the cluster',
        d: 'ClusterIP, which is also the default if you specify no type',
        e: 'NodePort, since it exposes the service only on the cluster network',
        f: 'ExternalName, which aliases the service to an in-cluster DNS record',
        mmr: 300,
        tags: ['Kubernetes', 'Fundamentals']
    },
    {
        question: 'Every dashboard is green, yet a customer reports checkout failing. What does this expose about your setup?',
        a: 'Nothing — green dashboards mean the fault must lie with the customer',
        b: 'The dashboards need a faster refresh interval to catch short failures',
        c: 'You can see the failures you predicted, but cannot ask new questions',
        d: 'Monitoring covers known modes; this failure was not one of them',
        e: 'Observability applies to distributed systems only, so it would not help',
        f: 'The metrics pipeline is dropping data before it reaches the dashboards',
        mmr: 300,
        tags: ['Observability', 'Reliability']
    },
    {
        question: 'The same image must run in dev and prod with different endpoints. Where does that config belong?',
        a: 'Baked into a separate image built per environment at release time',
        b: 'In the pod spec\'s resource limits, set differently per environment',
        c: 'A ConfigMap, injected as environment variables or mounted files',
        d: 'Outside the image, so one build serves every environment',
        e: 'In a NetworkPolicy that routes each environment to its own endpoint',
        f: 'In cluster DNS, so the same hostname resolves differently per cluster',
        mmr: 300,
        tags: ['Kubernetes', 'Delivery']
    },
    {
        question: 'What are the three pillars of observability?',
        a: 'Alerting rules, dashboards, and the runbooks that on-call engineers follow',
        b: 'CPU utilisation, memory consumption, and network throughput metrics',
        c: 'Metrics, logs, and traces — three complementary views of behaviour',
        d: 'Aggregated measurements, timestamped events, and request flows across services',
        e: 'Uptime percentage, request latency, and the overall error rate',
        f: 'Health checks, synthetic monitoring, and automated anomaly detection',
        mmr: 300,
        tags: ['Observability', 'Fundamentals']
    },
    {
        question: 'You are copying the same twelve YAML files per environment, editing four values each time. What fixes this?',
        a: 'A Deployment, which already handles the rollout differences per environment',
        b: 'A dashboard that visualises which values differ between the environments',
        c: 'A Helm chart — templated manifests, versioned and installed as a unit',
        d: 'Templating the manifests so the values become install-time inputs',
        e: 'A policy engine that validates each copy before it is applied',
        f: 'A service mesh config that abstracts the differences between environments',
        mmr: 300,
        tags: ['Kubernetes', 'Automation']
    },
    {
        question: 'A release goes bad and you need to be back on the old version within seconds. What deployment style buys that?',
        a: 'Deploying to production and staging together behind shared traffic',
        b: 'Shifting traffic gradually between versions, segmented by class of user',
        c: 'Blue-green — two identical environments with traffic switched between them',
        d: 'Keeping the previous environment running so rollback is a switch',
        e: 'Trying the release on a small share of users before rolling out further',
        f: 'Running the same version across several cloud providers simultaneously',
        mmr: 300,
        tags: ['CI/CD', 'Delivery']
    },
    {
        question: 'Traffic triples every weekday at 09:00 and your pods saturate. What should you configure?',
        a: 'A controller that adds nodes to the cluster when capacity runs short',
        b: 'A resource that caps the maximum CPU any single pod may consume',
        c: 'An HPA, scaling replica count against observed CPU or custom metrics',
        d: 'Autoscaling the replica count, assuming resource requests are set sensibly',
        e: 'A scheduler plugin that spreads pods evenly across the available nodes',
        f: 'Vertical scaling that raises each pod\'s CPU and memory as load grows',
        mmr: 300,
        tags: ['Kubernetes', 'Reliability']
    }
];
exports.default = sreQuestions;
