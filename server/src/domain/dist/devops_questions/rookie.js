"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const rookieQuestions = [
    {
        question: 'Your team merges code that nobody built or tested until release day. What does a CI/CD pipeline change?',
        a: 'It provisions the cloud infrastructure the application will eventually run on',
        b: 'It stores the source code and keeps a history of every change',
        c: 'Every change is built, tested and deployed automatically instead of in a batch',
        d: 'Problems surface at merge time rather than on release day',
        e: 'It watches how the application performs once it is live in production',
        f: 'It applies the team\'s code style and formatting rules to each commit',
        mmr: 250,
        tags: ['CI/CD', 'Delivery']
    },
    {
        question: 'What is a Docker container?',
        a: 'A virtual machine that boots and runs a full guest operating system',
        b: 'A cloud service that runs application code without any servers to manage',
        c: 'An isolated runtime packaging an application together with its dependencies',
        d: 'A portable bundle of code and dependencies that runs the same anywhere',
        e: 'A tool that orchestrates many services across a cluster of machines',
        f: 'A network namespace that isolates traffic passing between services',
        mmr: 250,
        tags: ['Containerization', 'Fundamentals']
    },
    {
        question: '"It works in staging but not production." Both were set up by hand. What would IaC have prevented?',
        a: 'Nothing — the application code is what differs between the environments',
        b: 'It would have caught the difference through the provider\'s web console',
        c: 'The drift, since both environments would come from the same committed definition',
        d: 'Each environment could be rebuilt from a file rather than from memory',
        e: 'It would have moved the infrastructure logic inside the application itself',
        f: 'It would have scaled production up automatically to match staging\'s load',
        mmr: 250,
        tags: ['IaC', 'Automation']
    },
    {
        question: 'Your pipeline runs every test and stops, waiting for someone to click deploy. Which practice is that?',
        a: 'Continuous deployment, since the pipeline reaches production unaided',
        b: 'Neither — a manual gate disqualifies it from both practices',
        c: 'Continuous delivery: always releasable, with a human approving the release',
        d: 'Continuous delivery, one approval short of continuous deployment',
        e: 'Continuous integration, because the tests are the only automated stage',
        f: 'Continuous delivery, but only if the gate sits before the staging environment',
        mmr: 250,
        tags: ['CI/CD', 'Delivery']
    },
    {
        question: 'What is a cloud region?',
        a: 'A group of servers racked together inside one single data centre',
        b: 'A pricing tier that providers use to charge different rates by market',
        c: 'A geographic area where a provider runs a cluster of data centres',
        d: 'A physical location holding several availability zones you can deploy into',
        e: 'A network boundary separating public cloud resources from private ones',
        f: 'A set of cloud services made available only in particular countries',
        mmr: 250,
        tags: ['Cloud Native', 'Fundamentals']
    },
    {
        question: 'One of your three application instances starts returning errors. What should the load balancer do?',
        a: 'Encrypt the traffic being sent to the instance that is failing',
        b: 'Buffer the failing instance\'s share of requests until it recovers',
        c: 'Stop sending it requests and spread them across the healthy instances',
        d: 'Route around it, provided a health check is actually configured',
        e: 'Cache the last good response and serve that to users instead',
        f: 'Compress the traffic to the failing instance to lighten its load',
        mmr: 250,
        tags: ['Cloud Native', 'Reliability']
    },
    {
        question: 'What is a Dockerfile?',
        a: 'A configuration file describing how to orchestrate several containers together',
        b: 'A network policy controlling which containers may talk to each other',
        c: 'A text file of instructions for building a Docker image',
        d: 'A recipe assembling a container image one layer at a time',
        e: 'A manifest stating how many replicas of a container should run',
        f: 'A security policy restricting what a container may access on its host',
        mmr: 250,
        tags: ['Containerization', 'Fundamentals']
    },
    {
        question: 'You run three instances of your service, all in one availability zone. What risk remains?',
        a: 'The three instances will compete for the same billing quota and throttle',
        b: 'Nothing meaningful — three instances is enough redundancy on its own',
        c: 'One zone losing power or network takes down all three at once',
        d: 'The instances share a failure domain, so they can fail together',
        e: 'Data residency rules may be breached by keeping all copies together',
        f: 'The provider may reclaim the hardware since it is not reserved',
        mmr: 250,
        tags: ['Cloud Native', 'Reliability']
    },
    {
        question: 'What is the primary role of a version control system in a CI/CD workflow?',
        a: 'To apply code formatting and style rules to every commit automatically',
        b: 'To push the finished application code out to production environments',
        c: 'To be the source of truth whose commits trigger the pipeline',
        d: 'To record every change so pipeline runs have something to build from',
        e: 'To hold the secrets and credentials that deployments need at runtime',
        f: 'To store the build artefacts and container images a pipeline produces',
        mmr: 250,
        tags: ['CI/CD', 'Fundamentals']
    },
    {
        question: 'A container starts in under a second; the VM beside it takes a minute. Why the difference?',
        a: 'Containers are allocated faster storage than virtual machines receive',
        b: 'The VM is larger, and size is the only thing separating the two',
        c: 'The VM boots its own kernel and OS; the container reuses the host\'s',
        d: 'The container skips the operating system boot entirely',
        e: 'Containers start faster only because a hypervisor pre-warms them',
        f: 'The VM must be scheduled onto hardware while containers never are',
        mmr: 250,
        tags: ['Containerization', 'Fundamentals']
    }
];
exports.default = rookieQuestions;
