"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        question: 'Cloud spend is up 60% and no team can say which of their services caused it. What discipline addresses this?',
        a: 'A financial audit verifying the accuracy of the provider\'s invoices',
        b: 'Automated shutdown of any cloud resource found sitting idle',
        c: 'FinOps — joining engineering, finance and business to govern spend deliberately',
        d: 'Making cost visible per team so spend becomes an engineering trade-off',
        e: 'Renegotiating committed-use discounts with the cloud provider',
        f: 'Charging cloud spend back to the individual engineers who provisioned it',
        mmr: 400,
        tags: ['Cloud Native', 'Observability']
    },
    {
        question: 'A pod is being OOMKilled repeatedly while a neighbour just runs slowly. What explains the different outcomes?',
        a: 'The first pod set a request where the second one set a limit',
        b: 'The first exceeded its request; requests are enforced and limits are advisory',
        c: 'Memory over a limit cannot be reclaimed, so it kills; CPU throttles',
        d: 'Memory limits kill and CPU limits throttle, which is the asymmetry here',
        e: 'The neighbour set requests equal to limits, which disables enforcement',
        f: 'CPU overuse evicts a pod while memory overuse merely slows it down',
        mmr: 400,
        tags: ['Kubernetes', 'Reliability']
    },
    {
        question: 'Your failover has never been exercised outside a planning document. What discipline would change that?',
        a: 'Deleting production services at random to confirm backups restore cleanly',
        b: 'A test method that mutates code in order to expose latent bugs',
        c: 'Chaos engineering — injecting failure under controlled conditions to verify resilience',
        d: 'Breaking things deliberately, before they break on their own schedule',
        e: 'Load testing that simulates peak traffic with randomised request patterns',
        f: 'Red-team exercises attempting to breach the system\'s defences',
        mmr: 400,
        tags: ['SRE', 'Incident Management']
    },
    {
        question: 'A node drain has hung for an hour. Your PDB requires minAvailable equal to the replica count. Why?',
        a: 'Draining terminates every pod at once and waits for manual rescheduling',
        b: 'PDBs block eviction during node failure, which is what a drain triggers',
        c: 'No pod can be evicted without breaching the budget, so the drain waits forever',
        d: 'The budget leaves no headroom, so nothing may move',
        e: 'Drains proceed only if a replacement node is provisioned within sixty seconds',
        f: 'PDBs govern StatefulSets alone, so the Deployment is blocking for another reason',
        mmr: 400,
        tags: ['Kubernetes', 'SRE']
    },
    {
        question: 'Going multi-region, your team wants writes served everywhere. What does that commit you to?',
        a: 'Serving from a single region at a time, with the rest kept warm',
        b: 'Synchronous replication, which active-passive designs avoid entirely',
        c: 'Resolving conflicting concurrent writes, which a standby design never faces',
        d: 'Handling write conflicts as the price of every region being live',
        e: 'Nothing extra — active-active gives a zero recovery time objective outright',
        f: 'Dropping replication between regions, since each now owns its own data',
        mmr: 400,
        tags: ['Cloud Native', 'SRE']
    },
    {
        question: 'You must guarantee no privileged container is ever admitted, cluster-wide, without trusting every team. How?',
        a: 'RBAC rules denying the create verb on privileged pod specifications',
        b: 'A scheduler policy refusing to place privileged pods onto any node',
        c: 'An admission controller intercepting API requests before the object persists',
        d: 'A webhook that rejects non-compliant resources as they are submitted',
        e: 'A policy applied to non-admin users, since admins are trusted by definition',
        f: 'Replacing RBAC with a policy engine that supersedes it in modern clusters',
        mmr: 400,
        tags: ['Kubernetes', 'Automation']
    },
    {
        question: 'Product teams keep filing tickets asking your team to deploy for them. What should change?',
        a: 'Your team writes the production code and the product teams stop deploying',
        b: 'Your team takes incident response while the product teams own the pipelines',
        c: 'Build golden paths the teams can use themselves, cutting their cognitive load',
        d: 'Treat the infrastructure as a self-service product with internal customers',
        e: 'Your team owns the cloud budget and the product teams own deployments',
        f: 'Nothing — a ticket queue is how a DevOps team is meant to operate',
        mmr: 400,
        tags: ['SRE', 'Cloud Native']
    },
    {
        question: 'Every incident this year had a cause nobody had written an alert for. How should you instrument?',
        a: 'Enumerate the remaining failure modes and write a specific alert for each',
        b: 'Narrow to the four golden signals so the overhead stays manageable',
        c: 'Capture high-cardinality telemetry so novel questions can be asked afterwards',
        d: 'Instrument to investigate after the fact rather than to alert beforehand',
        e: 'Hand monitoring to a vendor so no observability infrastructure is maintained',
        f: 'Retain every log and metric unfiltered so nothing can possibly be missed',
        mmr: 400,
        tags: ['Observability', 'SRE']
    },
    {
        question: 'The business says four hours down is survivable but losing a day of orders is not. Which numbers are those?',
        a: 'Both are RTO figures, one for service and one for data recovery',
        b: 'Four hours is the RPO and the day of orders is the RTO',
        c: 'Four hours is the RTO; a day of orders sets the RPO',
        d: 'One bounds downtime and the other bounds data loss, both in time',
        e: 'RTO covers the database and RPO covers the application layer',
        f: 'A four-hour RTO forces the RPO down to four hours as well',
        mmr: 400,
        tags: ['SRE', 'Incident Management']
    },
    {
        question: 'A team proposes self-hosting Kafka to cut the managed-service bill in half. What is your first question?',
        a: 'None needed — managed services cost more than self-hosting at every scale',
        b: 'Whether the data can legally leave your control, which self-hosting solves',
        c: 'Who carries the upgrades, capacity planning and pages the saving now buys',
        d: 'Whether you would rather pay the vendor or staff the on-call rota',
        e: 'Whether the workload is stateful, since the choice is moot for stateless ones',
        f: 'Whether the managed version would outperform a self-hosted cluster anyway',
        mmr: 400,
        tags: ['Cloud Native', 'Reliability']
    }
];
exports.default = staffQuestions;
