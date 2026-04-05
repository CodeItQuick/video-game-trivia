"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const securityEngineerQuestions = [
    {
        question: 'What is the difference between symmetric and asymmetric encryption?',
        a: 'Symmetric encryption is slower; asymmetric encryption is used for bulk data',
        b: 'Symmetric encryption uses certificates; asymmetric uses pre-shared keys',
        c: 'Symmetric encryption uses a single shared key for both encryption and decryption (fast, used for bulk data); asymmetric encryption uses a public/private key pair, where the public key encrypts and the private key decrypts',
        d: 'Symmetric encryption (e.g., AES) uses one secret key and is computationally efficient for large data; asymmetric encryption (e.g., RSA, ECC) uses mathematically linked key pairs and is typically used for key exchange and digital signatures',
        e: 'Symmetric encryption is quantum-safe; asymmetric is not',
        f: 'Symmetric encryption is used in TLS handshakes; asymmetric is used for session data',
        mmr: 350,
        tags: ['Cryptography', 'Encryption']
    },
    {
        question: 'What is threat modelling?',
        a: 'A process of generating synthetic attack traffic to test IDS systems',
        b: 'A compliance exercise that maps security controls to regulatory requirements',
        c: 'A structured process of identifying and prioritising potential threats to a system, understanding attack surfaces, and determining appropriate mitigations before vulnerabilities are exploited',
        d: 'A proactive security practice (using frameworks like STRIDE or PASTA) where teams systematically enumerate assets, entry points, threats, and countermeasures to inform secure design decisions',
        e: 'A red team exercise where ethical hackers simulate nation-state adversaries',
        f: 'A UML-based notation for documenting trust boundaries in architecture diagrams',
        mmr: 350,
        tags: ['Threat Modelling', 'Secure Design']
    },
    {
        question: 'What is the difference between SAST and DAST?',
        a: 'SAST scans containers at runtime; DAST scans source code at build time',
        b: 'SAST is manual code review; DAST is automated penetration testing',
        c: 'SAST (Static Application Security Testing) analyses source code without executing it to find vulnerabilities; DAST (Dynamic Application Security Testing) tests a running application by sending malicious inputs and observing responses',
        d: 'SAST inspects code statically at rest (e.g., during CI), finding issues like hardcoded secrets and injection sinks; DAST attacks a live application from outside, discovering runtime vulnerabilities like XSS and authentication bypasses',
        e: 'SAST is a cloud security tool; DAST is an on-premise network scanner',
        f: 'SAST detects infrastructure misconfigurations; DAST detects code quality issues',
        mmr: 350,
        tags: ['SAST', 'DAST', 'Secure SDLC']
    },
    {
        question: 'What is a supply chain attack?',
        a: 'A physical attack on data centres by compromising delivery personnel',
        b: 'A network intrusion that exploits weak links in logistics software',
        c: 'A cyberattack that targets a software\'s upstream dependencies or build pipeline rather than the target directly, compromising third-party libraries, build tools, or package registries to distribute malicious code',
        d: 'An attack that compromises a trusted vendor, open-source package, or CI/CD pipeline to inject malicious code into software that is then distributed to downstream customers (e.g., SolarWinds, XZ Utils)',
        e: 'A DDoS attack that exploits vulnerabilities in CDN caching infrastructure',
        f: 'An attack that targets container registries to inject malware into base images',
        mmr: 350,
        tags: ['Supply Chain', 'Attacks']
    },
    {
        question: 'What is certificate pinning?',
        a: 'A technique for caching TLS certificates to reduce handshake latency',
        b: 'A method of storing root CA certificates in the operating system trust store',
        c: 'A security technique where a client hardcodes or validates the expected certificate or public key of a server, rejecting connections if the certificate does not match even if it is signed by a trusted CA',
        d: 'A defence against MITM attacks where an app expects a specific certificate fingerprint or public key, ensuring that even a compromised or rogue CA cannot intercept traffic by issuing fraudulent certificates',
        e: 'A HSTS directive that pins a domain\'s certificate for browser caching',
        f: 'A certificate transparency log mechanism for detecting rogue certificates',
        mmr: 350,
        tags: ['TLS', 'Cryptography']
    },
    {
        question: 'What is the OWASP Top 10 and why is it significant?',
        a: 'A list of the ten most-exploited CVEs published annually by MITRE',
        b: 'A scoring system that ranks software vendors by their vulnerability disclosure practices',
        c: 'A regularly updated list of the ten most critical web application security risks, published by OWASP to raise awareness and guide developers, testers, and organisations in prioritising security efforts',
        d: 'An industry-consensus document that identifies the most prevalent and impactful web security risks (e.g., injection, broken auth, SSRF), serving as a baseline for secure development training and audits',
        e: 'A compliance checklist required by PCI DSS for all e-commerce applications',
        f: 'A set of OWASP test cases integrated into commercial DAST tooling',
        mmr: 350,
        tags: ['OWASP', 'Fundamentals']
    },
    {
        question: 'What is Server-Side Request Forgery (SSRF)?',
        a: 'A client-side attack where JavaScript forges server timestamps',
        b: 'A protocol flaw where HTTP/2 requests can spoof server responses',
        c: 'A vulnerability where an attacker can cause the server to make HTTP requests to internal resources or external services, potentially accessing metadata services, internal APIs, or bypassing firewalls',
        d: 'An attack where malicious input tricks a server into fetching arbitrary URLs, allowing attackers to reach internal infrastructure (e.g., cloud metadata endpoints, internal services) that is not directly accessible from the internet',
        e: 'A misconfiguration that allows unauthenticated access to server logs',
        f: 'A session hijacking technique that exploits HTTP request smuggling',
        mmr: 350,
        tags: ['OWASP', 'SSRF']
    },
    {
        question: 'What is a zero-day vulnerability?',
        a: 'A vulnerability that has been patched on the day it was disclosed',
        b: 'A bug that only affects software running for fewer than 24 hours',
        c: 'A previously unknown security vulnerability for which no patch exists yet, giving defenders zero days to fix the issue before it can be exploited',
        d: 'A vulnerability that is unknown to the vendor and the public, meaning no official fix is available and attackers who discover it have a window of exploitation before defences can be deployed',
        e: 'A critical severity vulnerability that must be patched within 24 hours',
        f: 'A vulnerability that was introduced on day zero of a software project',
        mmr: 350,
        tags: ['CVE', 'Vulnerability Management']
    },
    {
        question: 'What is defence in depth?',
        a: 'The practice of deploying multiple antivirus vendors simultaneously',
        b: 'A strategy of patching all systems to the deepest supported version',
        c: 'A security strategy that layers multiple independent controls so that if one fails, others still provide protection — no single point of failure can compromise the entire system',
        d: 'A layered security approach where firewalls, IDS, encryption, access controls, and monitoring work in combination, so an attacker must defeat all layers rather than a single control',
        e: 'A compliance requirement for critical infrastructure to maintain backup systems',
        f: 'A testing methodology that explores deeper code paths for hidden vulnerabilities',
        mmr: 350,
        tags: ['Principles', 'Secure Design']
    },
    {
        question: 'What is the difference between a vulnerability and an exploit?',
        a: 'Vulnerabilities are theoretical; exploits are always confirmed in the wild',
        b: 'Vulnerabilities affect software; exploits affect hardware',
        c: 'A vulnerability is a weakness or flaw in a system that could be leveraged by an attacker; an exploit is the specific code, technique, or sequence of actions that takes advantage of that vulnerability',
        d: 'A vulnerability is the underlying security flaw (e.g., a buffer overflow); an exploit is the working attack that weaponises it — turning the theoretical weakness into a practical intrusion',
        e: 'A vulnerability is found by vendors; an exploit is found by researchers',
        f: 'Vulnerabilities are scored with CVSS; exploits are scored with EPSS only',
        mmr: 350,
        tags: ['CVE', 'Fundamentals']
    }
];
exports.default = securityEngineerQuestions;
