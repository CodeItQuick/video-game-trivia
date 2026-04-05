"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const penetrationTesterQuestions = [
    {
        question: 'What is CSRF (Cross-Site Request Forgery)?',
        a: 'An attack where a malicious site reads cookies from another domain',
        b: 'A server-side vulnerability where session tokens are stored in plaintext',
        c: 'An attack that tricks an authenticated user\'s browser into making unintended requests to a trusted site, exploiting the trust the server has in the user\'s session',
        d: 'A vulnerability where a malicious website induces a victim\'s browser to perform state-changing actions on a different site where the victim is logged in',
        e: 'A protocol flaw in OAuth that allows token leakage via redirect URIs',
        f: 'A browser vulnerability that allows one tab to read another tab\'s DOM',
        mmr: 300,
        tags: ['OWASP', 'CSRF']
    },
    {
        question: 'What is the difference between authentication and authorisation?',
        a: 'Authentication encrypts data; authorisation signs it',
        b: 'They are the same concept applied at different layers of the stack',
        c: 'Authentication verifies who you are (identity), while authorisation determines what you are allowed to do (permissions) after identity is confirmed',
        d: 'Authentication is the process of proving identity (e.g., password, MFA); authorisation is the process of granting or denying access to resources based on that proven identity',
        e: 'Authentication is performed by the client; authorisation by the server',
        f: 'Authentication uses public-key cryptography; authorisation uses RBAC',
        mmr: 300,
        tags: ['Authentication', 'Authorisation']
    },
    {
        question: 'What is a JWT (JSON Web Token)?',
        a: 'A database format for storing user roles and permissions as JSON',
        b: 'A compression algorithm for reducing the size of HTTP responses',
        c: 'A compact, URL-safe token format consisting of a header, payload, and signature, used to securely transmit claims between parties and often used for stateless authentication',
        d: 'A self-contained token encoding user claims as base64-encoded JSON, signed with a secret or private key, allowing servers to verify authenticity without a session store',
        e: 'A protocol for sharing session state between multiple application servers',
        f: 'An encryption standard for securing sensitive fields in API responses',
        mmr: 300,
        tags: ['Authentication', 'JWT']
    },
    {
        question: 'What is a CVSS score?',
        a: 'A proprietary scoring system used internally by Microsoft to rate bugs',
        b: 'A count of the number of systems affected by a given vulnerability',
        c: 'The Common Vulnerability Scoring System — an open framework for rating the severity of security vulnerabilities on a scale of 0–10 based on exploitability, impact, and scope',
        d: 'A standardised numerical score (0.0–10.0) that quantifies the severity of a CVE by assessing attack vector, complexity, privileges required, and impact on confidentiality, integrity, and availability',
        e: 'A metric that measures how quickly a patch is released after a vulnerability is disclosed',
        f: 'A risk assessment scale specific to web application vulnerabilities',
        mmr: 300,
        tags: ['CVE', 'Vulnerability Management']
    },
    {
        question: 'What is stored XSS vs reflected XSS?',
        a: 'Stored XSS targets databases; reflected XSS targets application servers',
        b: 'They are identical attacks with different delivery mechanisms based on browser type',
        c: 'Stored XSS persists malicious scripts in the database, executing for every user who views the affected page; reflected XSS embeds the payload in a URL that must be clicked to execute',
        d: 'Stored XSS saves the attack payload server-side so it affects all future visitors; reflected XSS is a transient attack where the injected script is echoed immediately from the server in a single request',
        e: 'Stored XSS uses cookies; reflected XSS uses localStorage for payload delivery',
        f: 'Stored XSS is a server-side vulnerability; reflected XSS is client-side only',
        mmr: 300,
        tags: ['XSS', 'OWASP']
    },
    {
        question: 'What is the purpose of a Content Security Policy (CSP)?',
        a: 'To enforce HTTPS redirects and prevent mixed content on web pages',
        b: 'To rate-limit API requests and prevent denial-of-service attacks',
        c: 'An HTTP header that tells browsers which content sources are trusted, preventing execution of inline scripts and resources from untrusted origins to mitigate XSS and data injection attacks',
        d: 'A browser security mechanism that restricts what resources a page can load and execute, significantly reducing the attack surface for XSS by whitelisting trusted script and style sources',
        e: 'A TLS extension that pins certificates to prevent MITM attacks',
        f: 'A cookie attribute that prevents JavaScript from reading session tokens',
        mmr: 300,
        tags: ['XSS', 'Browser Security']
    },
    {
        question: 'What is password hashing and why is it important?',
        a: 'Converting a password to base64 so it can be stored safely in a database',
        b: 'Encrypting passwords with a symmetric key so they can be decrypted by the server',
        c: 'A one-way transformation of a password using an algorithm like bcrypt or Argon2, producing a fixed-length digest that cannot be reversed, so stored passwords remain safe even if the database is breached',
        d: 'The use of a slow, salted hash function to store passwords such that an attacker who obtains the database cannot feasibly recover plaintext passwords, even with GPU-powered brute force',
        e: 'Encoding passwords with SHA-1 before storing them in plaintext columns',
        f: 'A tokenisation technique that replaces passwords with randomised identifiers',
        mmr: 300,
        tags: ['Authentication', 'Cryptography']
    },
    {
        question: 'What is an Insecure Direct Object Reference (IDOR)?',
        a: 'A vulnerability where JavaScript directly accesses the DOM without sanitisation',
        b: 'An attack that modifies HTTP redirects to point to attacker-controlled pages',
        c: 'A vulnerability where an application exposes internal object references (like database IDs) in URLs or parameters, and fails to verify that the requesting user is authorised to access that specific object',
        d: 'An access control flaw where user-supplied input is used to access objects directly without authorisation checks, allowing attackers to manipulate references to access other users\' data',
        e: 'A server-side vulnerability where file paths are exposed in API responses',
        f: 'A configuration issue where object serialisation reveals internal class names',
        mmr: 300,
        tags: ['OWASP', 'Access Control']
    },
    {
        question: 'What is OAuth 2.0 used for?',
        a: 'Encrypting API traffic between microservices using mutual TLS',
        b: 'Generating short-lived session tokens for server-side rendered applications',
        c: 'An open standard authorisation framework that allows third-party applications to obtain limited access to a user\'s resources on another service without exposing credentials',
        d: 'A delegation protocol that lets users grant scoped access to their data on one service to another service, using access tokens rather than sharing passwords',
        e: 'A protocol for securely exchanging public keys between services',
        f: 'A specification for encoding user roles in signed certificates',
        mmr: 300,
        tags: ['Authentication', 'OAuth']
    },
    {
        question: 'What is the purpose of input validation and sanitisation?',
        a: 'To format user input to match the UI design guidelines of an application',
        b: 'To compress API payloads before storing them in the database',
        c: 'To ensure user-supplied data conforms to expected types, formats, and ranges before processing, and to remove or encode dangerous characters that could be used in injection attacks',
        d: 'A security control that rejects malformed input early (validation) and neutralises dangerous content (sanitisation) to prevent SQL injection, XSS, command injection, and other injection attacks',
        e: 'To convert all user inputs to lowercase before storage for consistency',
        f: 'A UI pattern that provides real-time feedback on form field errors',
        mmr: 300,
        tags: ['Secure Coding', 'Injection']
    }
];
exports.default = penetrationTesterQuestions;
