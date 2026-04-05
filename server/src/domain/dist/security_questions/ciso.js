"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cisoQuestions = [
    {
        question: 'What is the Log4Shell vulnerability (CVE-2021-44228) and why was it so severe?',
        a: 'A vulnerability in the Linux kernel\'s logging subsystem that allowed privilege escalation',
        b: 'A misconfiguration in AWS CloudWatch Logs that exposed log streams publicly',
        c: 'A critical RCE vulnerability in the widely-used Log4j logging library, exploitable via a single crafted log message containing a JNDI lookup string, granting unauthenticated remote code execution on the server',
        d: 'A severity-10.0 CVSS vulnerability in Log4j 2.x that allowed attackers to execute arbitrary code by injecting a JNDI LDAP payload into any logged string — trivially exploitable, massively deployed, and present in countless systems that log user input',
        e: 'A denial-of-service vulnerability in Log4j that crashed JVM processes with malformed inputs',
        f: 'A path traversal vulnerability in log file rotation that exposed server configuration',
        mmr: 400,
        tags: ['CVE', 'RCE']
    },
    {
        question: 'What is the difference between TLS 1.2 and TLS 1.3?',
        a: 'TLS 1.3 adds quantum-resistant cipher suites; TLS 1.2 uses only classical cryptography',
        b: 'TLS 1.3 requires client certificates; TLS 1.2 supports anonymous connections',
        c: 'TLS 1.3 reduces the handshake to one round-trip (vs. two in TLS 1.2), removes legacy cipher suites like RSA key exchange and RC4, and mandates forward secrecy for all connections',
        d: 'TLS 1.3 improves performance with a 1-RTT handshake and 0-RTT resumption, eliminates weak algorithms (SHA-1, 3DES, RSA key exchange), and provides stronger security guarantees including mandatory perfect forward secrecy via ephemeral Diffie-Hellman',
        e: 'TLS 1.3 introduces mutual authentication for all connections; TLS 1.2 only authenticates the server',
        f: 'TLS 1.3 uses post-quantum key encapsulation; TLS 1.2 uses RSA-2048 exclusively',
        mmr: 400,
        tags: ['TLS', 'Cryptography']
    },
    {
        question: 'What is a confused deputy problem in security?',
        a: 'A social engineering attack targeting helpdesk staff with elevated privileges',
        b: 'A vulnerability where an attacker impersonates a deputy administrator to bypass MFA',
        c: 'A security flaw where a program with elevated privileges is tricked by a less-privileged caller into performing actions on the caller\'s behalf that the caller could not perform directly',
        d: 'An authorisation vulnerability where a trusted intermediary (e.g., a server or browser) is manipulated into misusing its authority — the basis of CSRF, SSRF, and some OAuth attacks — because it cannot distinguish between legitimate and malicious requests',
        e: 'A privilege escalation attack on Active Directory where a user impersonates a Domain Admin',
        f: 'A misconfiguration in IAM role chaining that grants unintended cross-account access',
        mmr: 400,
        tags: ['Authorisation', 'Principles']
    },
    {
        question: 'What is perfect forward secrecy (PFS)?',
        a: 'A property of block ciphers that ensures each block is encrypted independently',
        b: 'A TLS feature that caches session keys to speed up resumption',
        c: 'A cryptographic property ensuring that session keys are not compromised even if the server\'s long-term private key is later stolen, by generating ephemeral keys per session that are discarded afterwards',
        d: 'A key exchange property achieved via ephemeral Diffie-Hellman (DHE/ECDHE), where each session uses a unique short-lived key — ensuring past sessions remain confidential even if the server\'s private key is eventually compromised',
        e: 'A cipher mode that prevents decryption of future messages if a current session key is leaked',
        f: 'A certificate rotation policy that replaces TLS certificates every 90 days',
        mmr: 400,
        tags: ['Cryptography', 'TLS']
    },
    {
        question: 'What is the difference between a penetration test and a red team exercise?',
        a: 'Penetration tests use automated tools; red team exercises are entirely manual',
        b: 'They are identical activities with different commercial pricing models',
        c: 'A penetration test has a defined, time-boxed scope and aims to find as many vulnerabilities as possible; a red team exercise simulates a realistic, goal-oriented adversary with full stealth to test detection and response capabilities',
        d: 'A pentest is a comprehensive vulnerability assessment with agreed scope and disclosure; a red team engagement emulates advanced persistent threats, tests blue team detection, and may span weeks or months with no restriction on attack paths',
        e: 'Penetration tests are performed by internal teams; red teams are external consultancies',
        f: 'A penetration test focuses on network infrastructure; a red team focuses on application layer',
        mmr: 400,
        tags: ['Penetration Testing', 'Red Teaming']
    },
    {
        question: 'What is PKCE (Proof Key for Code Exchange) and when is it required?',
        a: 'A password hashing extension for OAuth clients that use device-bound keys',
        b: 'A TLS certificate validation enhancement for mobile OAuth clients',
        c: 'An OAuth 2.0 extension that prevents authorisation code interception attacks by having the client generate a cryptographic verifier and challenge, ensuring only the originating client can exchange an auth code for tokens',
        d: 'A security enhancement for the OAuth authorisation code flow — mandatory for public clients (SPAs, mobile apps) — that binds an auth code to the client that requested it via a code challenge, preventing code interception attacks',
        e: 'A JWT extension that adds a proof-of-possession claim to access tokens',
        f: 'A FIDO2 mechanism for passwordless OAuth authentication flows',
        mmr: 400,
        tags: ['OAuth', 'Authentication']
    },
    {
        question: 'What is Spectre/Meltdown and what class of vulnerability do they represent?',
        a: 'A pair of network protocol vulnerabilities allowing ARP cache poisoning attacks',
        b: 'A software supply chain attack targeting CPU firmware update mechanisms',
        c: 'CPU microarchitecture vulnerabilities that exploit speculative execution to allow user-space processes to read arbitrary kernel memory or cross-process memory by measuring timing side channels via the CPU cache',
        d: 'Hardware-level speculative execution vulnerabilities where an attacker uses CPU timing side channels to leak sensitive data across isolation boundaries — affecting virtually every modern processor and requiring both hardware and OS-level mitigations',
        e: 'Hypervisor escape vulnerabilities that allow VMs to access host memory',
        f: 'UEFI vulnerabilities that persist malware across OS reinstalls and firmware updates',
        mmr: 400,
        tags: ['CVE', 'Hardware Security']
    },
    {
        question: 'What is SBOM (Software Bill of Materials) and why is it relevant to security?',
        a: 'A build automation manifest that lists compiler flags and linker dependencies',
        b: 'A packaging format for container images that includes metadata about base layers',
        c: 'A formal record of all components, libraries, and dependencies in a software product, enabling organisations to quickly identify whether they are affected when new vulnerabilities are disclosed in any dependency',
        d: 'A machine-readable inventory of a software\'s supply chain — every open-source package, version, and licence — that enables rapid impact assessment when a vulnerability like Log4Shell is discovered, and is increasingly mandated by government and enterprise procurement',
        e: 'A cryptographic attestation of a container image\'s contents, signed at build time',
        f: 'A runtime dependency graph generated by SAST tools to map code reuse',
        mmr: 400,
        tags: ['Supply Chain', 'Vulnerability Management']
    },
    {
        question: 'What is a timing attack and how can it be mitigated?',
        a: 'A DoS attack that exploits race conditions in multi-threaded server code',
        b: 'An attack that targets NTP servers to desynchronise clocks across a network',
        c: 'A side-channel attack that infers secret information (e.g., a password or cryptographic key) by measuring how long an operation takes, exploiting branches or comparisons that terminate early on mismatch',
        d: 'An attack exploiting variable execution time to recover secrets — e.g., a string comparison that returns early on first mismatch leaks information about the secret; mitigated by constant-time comparison functions (e.g., `crypto.timingSafeEqual`)',
        e: 'An attack that leverages CPU interrupt timing to read kernel memory across privilege boundaries',
        f: 'A network jitter attack that causes session tokens to expire prematurely',
        mmr: 400,
        tags: ['Cryptography', 'Side Channels']
    },
    {
        question: 'What is security by design and how does it differ from bolting on security?',
        a: 'Security by design uses hardware security modules; bolt-on security uses software controls',
        b: 'Security by design is an ISO standard; bolt-on security is a NIST framework',
        c: 'Security by design integrates security requirements, threat modelling, and controls from the earliest stages of software development, making security a fundamental design constraint rather than an afterthought',
        d: 'A philosophy where security is embedded into architecture decisions, coding standards, and processes from day one — with proactive threat modelling, least privilege design, and secure defaults — rather than added via reactive patches and tools after vulnerabilities are found',
        e: 'Security by design requires formal verification of all code paths before release',
        f: 'A DevSecOps practice of running SAST/DAST in every CI pipeline build',
        mmr: 400,
        tags: ['Secure Design', 'Principles']
    }
];
exports.default = cisoQuestions;
