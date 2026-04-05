"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
exports.default = rookieQuestions;
