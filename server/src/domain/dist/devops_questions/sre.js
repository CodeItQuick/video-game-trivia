"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
exports.default = sreQuestions;
