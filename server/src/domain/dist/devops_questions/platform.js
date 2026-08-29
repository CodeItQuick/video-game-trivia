"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const platformQuestions = [
    {
        question: 'Your contract promises 99.9% uptime. What should the internal target be set to, and why?',
        a: 'Exactly 99.9%, so the internal and external numbers cannot disagree',
        b: 'Below 99.9%, leaving room to ship faster than the contract demands',
        c: 'Stricter than 99.9%, so you breach your own target before the customer\'s',
        d: 'Tighter than the contract, giving you warning before penalties apply',
        e: 'It should track whatever the measured SLI reported over the last quarter',
        f: 'Internal targets are unnecessary once a contractual figure exists',
        mmr: 350,
        tags: ['SRE', 'Observability']
    },
    {
        question: 'Your service has burned 90% of its error budget with a month of the quarter left. What follows?',
        a: 'Nothing changes — the budget resets and the quarter continues as planned',
        b: 'The team is over its permitted defect count and should pause hiring',
        c: 'Risky changes pause and reliability work takes priority until it recovers',
        d: 'Slow down: the remaining margin cannot absorb another bad release',
        e: 'The on-call rotation expands to cover the additional expected incidents',
        f: 'More budget should be requested to fund better observability tooling',
        mmr: 350,
        tags: ['SRE', 'Reliability']
    },
    {
        question: 'You want a handful of real users on the new build before everyone gets it. Canary or blue-green?',
        a: 'Blue-green, since it is the option that keeps two environments running',
        b: 'Blue-green, which shifts traffic gradually while canary switches at once',
        c: 'Canary — a slice of live traffic hits the new version first',
        d: 'Canary, because blue-green moves everyone the moment you cut over',
        e: 'Canary, but only if the change involves a database migration',
        f: 'Blue-green with feature flags, since canary needs DNS-based shifting',
        mmr: 350,
        tags: ['CI/CD', 'Delivery']
    },
    {
        question: 'Six teams each hand-rolled retries, mTLS and tracing in their own services. What would consolidate that?',
        a: 'Replacing Kubernetes with a platform that provides these natively',
        b: 'A shared library that every team imports into its own service',
        c: 'A service mesh handling those concerns without touching application code',
        d: 'A sidecar beside each service, taking over the network concerns',
        e: 'An API gateway sitting in front of all external traffic to the cluster',
        f: 'Cluster-wide policy enforcing resource limits and scheduling rules',
        mmr: 350,
        tags: ['Kubernetes', 'Observability']
    },
    {
        question: 'After an outage, a manager asks who pushed the bad change. What should the retrospective produce instead?',
        a: 'A record of who approved the change, for the performance review cycle',
        b: 'A live document tracking the remediation steps as they are carried out',
        c: 'Contributing factors and owned actions, without attributing fault to a person',
        d: 'A timeline and follow-ups that treat the system as what failed',
        e: 'A customer-facing note explaining what went wrong during the outage',
        f: 'A decision on whether rolling back would have been faster than fixing forward',
        mmr: 350,
        tags: ['Incident Management', 'Reliability']
    },
    {
        question: 'Someone kubectl-edits a Deployment at 2am. Twenty minutes later the change is gone. What is running?',
        a: 'A CI job that redeployed the last built image over the manual edit',
        b: 'An admission controller that rejected the edit after it was applied',
        c: 'A GitOps reconciler, continuously syncing the cluster back to Git',
        d: 'Something treating Git as the truth and the cluster as derived',
        e: 'A scheduled rollback policy that reverts changes made outside work hours',
        f: 'Git branch protection, which blocked the change from persisting',
        mmr: 350,
        tags: ['CI/CD', 'IaC']
    },
    {
        question: 'You have forty HTTP services, each with a LoadBalancer Service, and the cloud bill is climbing. What now?',
        a: 'LoadBalancer only carries HTTP, so the services need converting to TCP',
        b: 'Ingress is deprecated, so consolidating onto fewer LoadBalancers is the fix',
        c: 'One Ingress can front them all, routing by host and path',
        d: 'Replace forty cloud load balancers with a single shared entry point',
        e: 'Move all forty into one namespace so a single Ingress can reach them',
        f: 'Install a service mesh, which LoadBalancer services require at this scale',
        mmr: 350,
        tags: ['Kubernetes', 'Cloud Native']
    },
    {
        question: 'Checkout takes eight seconds and crosses nine services. Nobody can say which one is slow. What is missing?',
        a: 'CPU and memory profiling running across every service simultaneously',
        b: 'Log aggregation pulling all nine services into one searchable stream',
        c: 'Tracing that follows one request across services, timing every hop',
        d: 'A shared trace ID linking the nine services into one picture',
        e: 'An audit trail recording which user made which call to each service',
        f: 'Integration tests exercising all nine services together under load',
        mmr: 350,
        tags: ['Observability', 'Reliability']
    },
    {
        question: 'Two servers built from the same script have drifted apart after a year of patching. What practice prevents this?',
        a: 'Locking the servers so they cannot be decommissioned or altered',
        b: 'Committing to one cloud provider so the environments stay consistent',
        c: 'Never patch in place — rebuild the image and replace it',
        d: 'Replacing servers on every change rather than updating them',
        e: 'A provider guarantee that instance types will not change underneath you',
        f: 'A compliance rule barring engineers from touching production by hand',
        mmr: 350,
        tags: ['IaC', 'Cloud Native']
    },
    {
        question: 'One malformed message keeps failing, retrying, and blocking the queue behind it. What should happen to it?',
        a: 'It should jump the queue as a priority message and be processed first',
        b: 'It should be buffered until a consumer with more capacity picks it up',
        c: 'After its retries are exhausted it moves to a DLQ for investigation',
        d: 'It gets set aside so the rest of the queue keeps moving',
        e: 'It should be archived, since the queue has finished processing it',
        f: 'It should be retained for audit and the consumer decommissioned',
        mmr: 350,
        tags: ['Cloud Native', 'Reliability']
    }
];
exports.default = platformQuestions;
