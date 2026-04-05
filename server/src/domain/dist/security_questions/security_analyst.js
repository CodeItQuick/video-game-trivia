"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const securityAnalystQuestions = [
    {
        question: 'What is SQL injection?',
        a: 'A method of encrypting database queries to protect sensitive data',
        b: 'A technique for optimising slow database queries using indexes',
        c: 'An attack where malicious SQL code is inserted into an input field to manipulate or expose the database, bypassing authentication or leaking data',
        d: 'A vulnerability where untrusted user input is interpreted as SQL commands, allowing attackers to read, modify, or delete database contents',
        e: 'A database migration technique for moving data between schemas',
        f: 'A method of connecting to databases using connection pooling',
        mmr: 250,
        tags: ['OWASP', 'Injection']
    },
    {
        question: 'What is Cross-Site Scripting (XSS)?',
        a: 'An attack that intercepts HTTPS traffic between a browser and server',
        b: 'A method of bypassing CORS policies by forging HTTP headers',
        c: 'A vulnerability where an attacker injects malicious scripts into web pages viewed by other users, allowing theft of session cookies or credential hijacking',
        d: 'An attack where untrusted scripts are executed in a victim\'s browser, typically by injecting JavaScript into vulnerable web page inputs or stored content',
        e: 'A technique for embedding iframes across different origins',
        f: 'A server-side attack that exploits JavaScript runtime environments',
        mmr: 250,
        tags: ['OWASP', 'XSS']
    },
    {
        question: 'What does HTTPS provide over HTTP?',
        a: 'Faster page load times through compression and caching',
        b: 'A way to bypass firewalls using encrypted tunnels',
        c: 'Encrypted communication between client and server using TLS, ensuring data confidentiality, integrity, and server authentication',
        d: 'Transport-layer security that prevents eavesdropping, tampering, and man-in-the-middle attacks by encrypting all data in transit',
        e: 'A stateless protocol that stores session tokens in URL parameters',
        f: 'An HTTP extension that compresses request and response bodies',
        mmr: 250,
        tags: ['Encryption', 'Transport Security']
    },
    {
        question: 'What is a brute-force attack?',
        a: 'An attack that exploits weak encryption algorithms to decrypt ciphertext',
        b: 'A social engineering technique that tricks users into revealing passwords',
        c: 'An attack where an adversary systematically tries every possible combination of passwords or keys until the correct one is found',
        d: 'A trial-and-error method of guessing credentials by exhaustively iterating through all possible values, relying on weak or short passwords to succeed',
        e: 'A network flooding attack that overwhelms a server with requests',
        f: 'An exploit that targets memory buffers to inject arbitrary code',
        mmr: 250,
        tags: ['Authentication', 'Attacks']
    },
    {
        question: 'What is the principle of least privilege?',
        a: 'Granting all users administrator access to reduce support overhead',
        b: 'Restricting access to production systems to only the security team',
        c: 'The security principle that every user, process, or system component should be granted only the minimum permissions needed to perform its specific function',
        d: 'A defence-in-depth strategy where access rights are kept as narrow as possible, limiting the blast radius of a compromised account or misconfigured service',
        e: 'A compliance rule requiring annual access reviews for all employees',
        f: 'An IAM pattern where permissions are inherited through role hierarchies',
        mmr: 250,
        tags: ['Access Control', 'Principles']
    },
    {
        question: 'What is phishing?',
        a: 'A network scanning technique used to discover open ports on a host',
        b: 'A method of stealing data by exploiting buffer overflow vulnerabilities',
        c: 'A social engineering attack where attackers send fraudulent messages that appear legitimate to trick victims into revealing credentials, clicking malicious links, or installing malware',
        d: 'A deceptive attack that impersonates trusted entities via email, SMS, or fake websites to manipulate users into surrendering sensitive information',
        e: 'A DNS poisoning technique that redirects users to malicious servers',
        f: 'A cryptographic attack that forges digital signatures on documents',
        mmr: 250,
        tags: ['Social Engineering', 'Attacks']
    },
    {
        question: 'What is two-factor authentication (2FA)?',
        a: 'A login method that requires two passwords to access an account',
        b: 'An encryption scheme that uses two separate keys to sign tokens',
        c: 'An authentication method that requires users to verify their identity using two distinct factors: something they know (password) and something they have (OTP device) or are (biometric)',
        d: 'A security layer that combines a knowledge factor (password) with a possession or inherence factor, making account compromise significantly harder even if credentials are stolen',
        e: 'A session management technique that invalidates tokens after two uses',
        f: 'A protocol where two servers mutually authenticate before exchanging data',
        mmr: 250,
        tags: ['Authentication', 'MFA']
    },
    {
        question: 'What is a firewall?',
        a: 'Software that encrypts hard drive contents to prevent data theft',
        b: 'A tool that detects and removes malware from infected systems',
        c: 'A network security device or software that monitors and controls incoming and outgoing traffic based on predefined security rules, acting as a barrier between trusted and untrusted networks',
        d: 'A security control that filters network packets by IP address, port, and protocol, enforcing policies that block unauthorised traffic from reaching protected systems',
        e: 'A certificate authority that issues and validates TLS certificates',
        f: 'A proxy server that caches web content to improve load times',
        mmr: 250,
        tags: ['Network Security']
    },
    {
        question: 'What is the CIA triad in information security?',
        a: 'A US government framework for classifying intelligence data',
        b: 'A model for assessing cyber threats: Critical, Important, and Advisory',
        c: 'The three core information security properties: Confidentiality (data accessible only to authorised parties), Integrity (data is accurate and unmodified), and Availability (data is accessible when needed)',
        d: 'A foundational security model covering Confidentiality (preventing unauthorised disclosure), Integrity (ensuring data is not tampered with), and Availability (keeping systems operational)',
        e: 'A compliance standard for cloud providers handling sensitive data',
        f: 'A risk management framework used in military network operations',
        mmr: 250,
        tags: ['Principles', 'Fundamentals']
    },
    {
        question: 'What is malware?',
        a: 'A category of poorly-written software that causes performance issues',
        b: 'An open-source security tool used to scan for software vulnerabilities',
        c: 'Software specifically designed to disrupt, damage, or gain unauthorised access to computer systems, including viruses, ransomware, spyware, and trojans',
        d: 'Any malicious software created with the intent to harm, infiltrate, or exploit a system — encompassing ransomware, worms, keyloggers, trojans, and rootkits',
        e: 'A system monitoring agent that tracks user activity for audit purposes',
        f: 'A licensed tool used by penetration testers to test system defences',
        mmr: 250,
        tags: ['Malware', 'Fundamentals']
    }
];
exports.default = securityAnalystQuestions;
