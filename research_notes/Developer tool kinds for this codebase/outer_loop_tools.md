# Outer-loop developer tool kinds (integrate, release, run, secure, collaborate), December 2026

How to read these notes:

- A linked list name after a kind is the awesome list that names the kind. The researcher read each linked list on 2026-12-17.
- **(K)** marks a tool or a fact that comes from the knowledge of the researcher. No page was read for it in this session. The report writer must treat a (K) item as unverified.
- "Fit" means fit for this stack: a Node.js API, a Vue 3 single-page frontend, Vercel (one serverless function plus static files), a hosted Postgres database, plain SQL migrations, Auth0 login, one developer, no CI pipeline.
- Stack correction from the repository: `server/package.json` lists `fastify`, `@fastify/cors`, `@fastify/static`, `@neondatabase/serverless` and `jose`. The API framework is Fastify, not Express. The database host is Neon. The server has no LLM SDK and no error-tracking SDK. The scripts `migrate` and `check:schema` exist. `.github/workflows/` holds two Claude agent workflows only.

## Catalog: every kind of outer-loop developer tool

### Takeaway

The lists name about 95 kinds in 14 groups. About 20 kinds give value to this stack. Vercel, GitHub, Neon and Auth0 supply about half of those 20 as platform features.

### Cited Findings

#### A. Integrate

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Source code host | Remote git host with pull requests. Gives one shared copy of the code. | GitHub, GitLab, Bitbucket, Gitea, Forgejo | GitHub (in use) | "Source Code Management" in [awesome-devops][ad] and [awesome-sre-tools][sret] |
| Continuous integration (CI) | A service that builds and tests each push. Finds a broken change before the merge. | Jenkins, GitHub Actions, CircleCI, Buildkite, Woodpecker | GitHub Actions. One workflow that runs `npm test`, the build and the lint. | [awesome-ci][ci] (one flat table of CI services). "Continuous Integration & Delivery" in [awesome-devops][ad] |
| Continuous delivery and GitOps | Automatic deploy of a build that passed. Removes manual deploy steps. | Argo CD, Octopus Deploy, AWS CodeDeploy, Tekton | Vercel "Deploy from Git" (in use). No separate tool. | "Continuous Delivery > Deployment" in [awesome-sre-tools][sret]. [Vercel docs][vdocs] |
| Pipeline engine and local pipeline runner | A pipeline that is code and that runs on a laptop and in CI. Stops lock-in to one CI vendor. | Dagger, Tekton, gitlab-ci-local, Pipelight | None. An npm script that chains test, build and lint does the same job. `act` (K) runs GitHub Actions locally. | [awesome-ci][ci] |
| Merge queue | Serializes merges and tests each merge result. Stops two green pull requests that break `main` together. | Mergify, GitHub merge queue (K), Graphite (K), Aviator (K) | None. One developer has no merge races. | Mergify under "CI and CD" in [free-for-dev][ffd] |
| Preview environment | A temporary deploy for each branch. Lets a person see a change before the merge. | Vercel previews, Bunnyshell, Netlify deploy previews (K), Neon database branches (K) | Vercel preview URL per branch (in use). Each new alias needs an Auth0 callback entry. | "Feature flags, environments and change management" in [awesome-platform-engineering][pe]. [Vercel docs][vdocs] |
| Code review platform and review bot | A place and a bot that examine a diff. Finds defects that tests miss. | Gerrit, Review Board, CodeRabbit, GitHub pull requests | GitHub pull requests plus the Claude review workflow (in use). | "Code review" in [awesome-devops][ad] |
| Hosted code quality and coverage service | A service that stores the coverage and the lint trend for each commit. Shows a quality drop on the pull request. | Codacy, Codecov, CodeFactor, SonarQube Cloud, Coveralls | Only with CI. Codecov gives one free private repository. | "Code Quality" in [free-for-dev][ffd]. [awesome-ci][ci] |
| CI test analytics | Finds flaky and slow tests across CI runs. | Buildkite Test Analytics, BuildPulse | None. No CI runs exist. | "CI and CD" in [free-for-dev][ffd] |

#### B. Release

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Artifact and package registry | A store for built packages. Lets other projects install a fixed version. | JFrog Artifactory, Sonatype Nexus, Cloudsmith, Pulp, GitHub Packages | None. The app is deployed, not published. The domain build output is committed to git. | "Artifact Repository" in [awesome-devops][ad]. "Artifact Repos" in [free-for-dev][ffd] |
| Container image registry | A store for container images. | Quay, Harbor, GitHub Container Registry, Zot, Docker Hub | None. Vercel does not run a container for this app. | "Container Image Registry" in [awesome-devops][ad] |
| Release and version automation | Computes the next version, tags it and publishes it. Removes manual version steps. | semantic-release (K), changesets (K), release-please (K), release-it (K) | None for a private app. A git tag per production deploy is sufficient. | No list in this session names the kind. See Gaps. |
| Changelog tool | Builds release notes from commits. | git-cliff (K), conventional-changelog (K), Keep a Changelog convention (K) | Optional. The commit notation of this project already gives a type letter that a script can group. | No list in this session names the kind. See Gaps. |

#### C. Dependencies and supply chain

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Dependency update bot | Opens a pull request when a dependency has a new version. Stops version rot. | Dependabot, Renovate | Dependabot or Renovate on GitHub. Renovate can group updates into one weekly pull request (K). | "Dependency Management" in [TaptuIT awesome-devsecops][tdso]. Renovate also in [awesome-platform-engineering][pe] |
| Software composition analysis (SCA) | Compares installed packages with a vulnerability database. | NPM Audit, Snyk Open Source, OWASP Dependency-Check, Dependency-Track | `npm audit` in each of the four packages. Dependabot alerts on GitHub. | "Dependency Management" in [TaptuIT awesome-devsecops][tdso]. Dependabot alerts in GitHub Free: [GitHub plans][gh] |
| Supply-chain security, SBOM and signing | Proves where a package came from and lists what a build contains. | Sigstore, Syft, Harden Runner, Preflight, Socket (K), CycloneDX (K) | `npm ci` with a committed lockfile (K). Socket GitHub app (K). An SBOM pays off only when a customer asks for one. | "Supply Chain Security" in [TaptuIT awesome-devsecops][tdso] |
| License checker | Lists the license of each dependency. Finds a license that the product cannot ship. | license-checker (K), FOSSA (K), ScanCode (K) | `npx license-checker --summary` one time before a commercial launch (K). | No list in this session names the kind. See Gaps. |

#### D. Security

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| SAST (static analysis for security) | Reads source code for insecure patterns. | Semgrep, SonarQube, Bearer, Bandit, Brakeman | Semgrep CLI with the JavaScript and TypeScript rules. CodeQL on GitHub (K). | "Static Analysis" in [TaptuIT awesome-devsecops][tdso]. "Web > Development" in [awesome-security][sec] |
| DAST (dynamic analysis) | Attacks the app while it runs. Finds defects that only show at run time. | OWASP ZAP, Burp Suite Enterprise, RESTler, sqlmap | ZAP baseline scan against a preview URL before an epic closes. | "Dynamic Analysis" in [TaptuIT awesome-devsecops][tdso]. "Web > Scanning / Pentesting" in [awesome-security][sec] |
| Secret scanner | Finds keys and tokens in the git history. | Gitleaks, truffleHog, git-secrets, Detect Secrets, GitGuardian | Gitleaks on the developer machine. GitHub push protection (K). | "Secrets Scanning" in [TaptuIT awesome-devsecops][tdso] |
| Container scanner | Finds vulnerable packages in an image. | Trivy, Grype, Clair, Hadolint | None. No image exists. | "Infrastructure as Code Analysis > Containers" in [TaptuIT awesome-devsecops][tdso] |
| IaC scanner and policy as code | Finds insecure cloud configuration in code. | Checkov, KICS, Terrascan, tfsec, Open Policy Agent, Kyverno | None. `vercel.json` is the only infrastructure file. | "Infrastructure as Code Analysis" in [TaptuIT awesome-devsecops][tdso]. "Security" in [awesome-devops][ad] |
| Security header and TLS check | Grades the HTTP response headers and the TLS setup of a live site. | Qualys SSL Labs, securityheaders.io, report-uri.io, Csper | Run securityheaders.io against production. Set the headers in `vercel.json` or with `@fastify/helmet` (K). | "General > Tools" in [awesome-appsec][appsec]. "Monitoring" in [TaptuIT awesome-devsecops][tdso] |
| Web application firewall (WAF) and bot control | Filters hostile requests before the app. | ModSecurity, BunkerWeb, NAXSI, Curiefense | Vercel Firewall, Bot Management and BotID (platform). `@fastify/rate-limit` in the app (K). | "Web > Web Application Firewall" in [awesome-security][sec]. [Vercel docs][vdocs] |
| Runtime application self-protection (RASP) | An agent inside the process that blocks an attack. | Sqreen, OpenRASP, Falco (for containers) | None. A serverless function has no long-lived agent. | "Web > Runtime Application Self-Protection" in [awesome-security][sec] |
| Threat model tool | Draws data flows and lists threats for each one. | OWASP Threat Dragon, Microsoft Threat Modelling Tool, IriusRisk | A one-page threat model in `docs/`. Threat Dragon if a diagram helps. | "Threat Modelling" in [TaptuIT awesome-devsecops][tdso]. "Attack Modeling" in [awesome-devsecops][dso] |
| Secret manager | Stores and rotates secrets outside the code. | HashiCorp Vault, SOPS, Infisical, OpenBao, Doppler | Vercel environment variables per environment (platform). | "Secret Management" in [awesome-devops][ad]. "Secrets Management" in [TaptuIT awesome-devsecops][tdso] |
| Intentionally vulnerable app | A practice target for security tools. | Juice Shop, OWASP NodeGoat, OWASP ServerlessGoat | None. It is a learning aid. | "Websites" in [awesome-appsec][appsec]. "Intentionally Vulnerable Applications" in [TaptuIT awesome-devsecops][tdso] |
| Security operations (hunting, alerting, threat intelligence, SIEM) | Watches a fleet for an intrusion. | osquery, OSSEC, Wazuh, Elastalert, MozDef | None. The team has no fleet. | "Tools > Hunting, Alerting, Threat Intelligence" in [awesome-devsecops][dso] |

#### E. Infrastructure and environments

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Infrastructure as code and configuration management | Declares servers and cloud resources in files. Makes an environment repeatable. | Terraform, Pulumi, Ansible, Puppet, Chef | `vercel.json` is the declaration. Terraform has a Vercel provider (K) that one project does not need. | "Automation & Orchestration" in [awesome-devops][ad]. "Infrastructure orchestration" in [awesome-sre-tools][sret] |
| IaC pull-request automation | Runs the IaC plan and apply from a pull request. | Atlantis, Digger, Terrateam, Spacelift, Terramate | None. | "Infrastructure and Artifacts Management" in [awesome-platform-engineering][pe]. "CI and CD" in [free-for-dev][ffd] |
| Container runtime | Packs an app with its operating system layer. | Docker, Podman, containerd | Docker only for a local Postgres. | "Continuous Delivery > Container" in [awesome-sre-tools][sret] |
| Container orchestration | Schedules containers across machines. | Kubernetes, Docker Swarm, Apache Mesos | None. | "Container Orchestration" in [awesome-sre-tools][sret] |
| Local environment and version manager | Pins the runtime version and the local services for each developer. | Nix, pyenv, tenv, mirrord, Docker Compose (K), dev containers (K), mise (K) | An `engines` field or `.nvmrc` (K). Docker Compose for Postgres or a Neon branch (K). | "Package Management & System Configuration" and "Productivity Tools" in [awesome-devops][ad] |
| Cloud emulator | Runs a copy of the cloud API on a laptop. | LocalStack, `vercel dev` (K) | `vercel dev` only to debug a Vercel-only fault (K). | "Open Source Cloud Platforms" in [awesome-devops][ad]. "Others" in [awesome-serverless][sls] |
| Service mesh and service discovery | Routes and secures calls between many services. | Consul, Istio, Linkerd, Zookeeper | None. One service exists. | "Service Discovery & Service Mesh" in [awesome-devops][ad] |
| Chaos engineering | Injects faults on purpose. | Chaos Toolkit, Chaos Monkey, Toxiproxy, Chaos Mesh | None. | "Chaos Engineering" in [awesome-devops][ad] |
| Load generator | Sends synthetic traffic. Finds the capacity limit. | JMeter, k6, Vegeta, Locust | k6 one time before a launch. The inner-loop researcher can also claim this kind. | "Load Generators and Synthetic Traffic" in [awesome-observability][obs] |
| Cost tool | Estimates or reports the cloud cost. | Infracost, OpenCost, serverlesscalc | The Vercel usage page (K). | "Observability and Cost Optimization" in [awesome-platform-engineering][pe]. "Cost calculators" in [awesome-serverless][sls] |
| Web server, proxy and certificate tool | Terminates TLS and routes requests. | Nginx, Caddy, HAProxy, Certbot, Let's Encrypt | Vercel supplies the CDN, the domains and the certificates. | "Web Servers" and "SSL" in [awesome-devops][ad]. [Vercel docs][vdocs] |
| VPN and tunnel | Reaches a private host, or shows a local server on a public URL. | WireGuard, OpenVPN, ngrok (K) | A tunnel only to test a webhook or an Auth0 callback from a phone (K). | "VPN" in [awesome-devops][ad]. "Tunneling, WebRTC, Web Socket Servers and Other Routers" in [free-for-dev][ffd] |

#### F. Host, deploy and runtime configuration

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Host and PaaS | Runs the app without server administration. | Vercel, Netlify, Render, Koyeb, Northflank, Dokku | Vercel (in use) | "PaaS" and "Web Hosting" in [free-for-dev][ffd]. "Applications Platforms" in [awesome-devops][ad] |
| Serverless functions and frameworks | Runs code on demand, with a bill per use. | AWS Lambda, Google Cloud Functions, Azure Functions, Cloudflare Workers, Serverless Framework, OpenFaaS | Vercel Functions (in use) | "Hosting and code execution in the cloud" and "Frameworks" in [awesome-serverless][sls] |
| Edge and CDN | Serves and transforms responses near the user. | Cloudflare Workers, Vercel CDN, Vercel Routing Middleware | Vercel CDN (in use) | "CDN and Protection" in [free-for-dev][ffd]. [Vercel docs][vdocs] |
| Scheduler and work queue | Runs a job later or on a schedule. | Posthook, qStash, Trigger.dev, pgmq, pgBoss, Graphile Worker | Vercel Cron. A Postgres queue (pgBoss) if a job must retry. | "Scheduling" in [awesome-serverless][sls]. "Work Queues" in [awesome-postgres][pg] |
| Feature flags | Turns a feature on or off without a deploy. Separates deploy from release. | LaunchDarkly, ConfigCat, OpenFeature, Statsig, GrowthBook | An environment variable or a database row first. Vercel Flags if a percentage rollout is necessary. | "Software Development - Feature Toggle" in [awesome-selfhosted][sh]. "Feature Toggles Management Platforms" in [free-for-dev][ffd]. [awesome-platform-engineering][pe] |
| Backend as a service | A hosted database, login and storage in one product. | Firebase, Supabase, Appwrite, Back4App | None. The app has its own API. | "All in one solutions" in [awesome-serverless][sls]. "BaaS" in [free-for-dev][ffd] |

#### G. Observability

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Logs | Collects, stores and searches log lines. Answers "what did the server do". | Loki, Graylog, Fluentd, Vector, Logstash, Grafana Cloud, Better Stack | Vercel runtime logs. JSON log lines from the Fastify logger (K). | "Collect > Logging", "Collector > Logging", "Processing" in [awesome-observability][obs]. "Log Management" in [free-for-dev][ffd] |
| Metrics | Stores numbers over time. Shows rate, errors and duration. | Prometheus, Telegraf, statsd, VictoriaMetrics, Grafana | Vercel Observability (platform). | "Collect > Metrics", "Storage > Time Series Database", "Dashboarding" in [awesome-observability][obs] |
| Traces | Follows one request across functions and queries. | OpenTelemetry, Jaeger, Zipkin, Grafana Tempo | None at first. The OpenTelemetry SDK later, if a slow request has no clear cause. | "Collect > Tracing" and "Storage > Tracing" in [awesome-observability][obs] |
| Application performance monitoring (APM) | Logs, metrics and traces in one product. | SigNoz, SkyWalking, coroot, New Relic, Datadog | None. Vercel Observability plus an error tracker cover one function. | "Application Performance Monitoring Solutions (APM)" in [awesome-observability][obs]. "Monitoring" in [free-for-dev][ffd] |
| Error tracking | Groups exceptions with a stack trace and a release. Tells the developer about a fault that a user did not report. | Sentry, Rollbar, Bugsnag, Honeybadger, GlitchTip, Bugsink | Sentry, with the Node SDK and the Vue SDK (K). This is the largest gap in the stack. | "Crash and Exception Handling" in [free-for-dev][ffd]. Sentry under "Observability & Monitoring" in [awesome-devops][ad] |
| Uptime and synthetic monitor | Calls the site on a schedule from outside. Tells the developer when the site is down. | Uptime Kuma, UptimeRobot, Freshping, Better Stack, Checkly | UptimeRobot on the health route and on the home page. | "Visualization > Uptime" in [awesome-observability][obs]. "Monitoring" in [free-for-dev][ffd] |
| Cron heartbeat monitor | Sends an alert when a scheduled job does not report. | Healthchecks.io | Only if a Vercel Cron job exists. | "Monitoring" in [free-for-dev][ffd] |
| Real-user monitoring and web vitals | Measures load speed in the browsers of real users. | Vercel Speed Insights, `web-vitals` library (K), Sentry browser tracing (K) | Vercel Speed Insights (platform). | [Vercel pricing][vprice]. No awesome list in this session names the kind. |
| Web and product analytics | Counts visits and user actions. | Matomo, Plausible, Umami, GoatCounter, PostHog | Vercel Web Analytics for page views. PostHog if funnels are necessary. | "Analytics" in [awesome-selfhosted][sh]. "Analytics, Events, and Statistics" in [free-for-dev][ffd] |
| Session replay | Records what a user saw and did. | FullStory, LogRocket, Microsoft Clarity, OpenReplay, Mouseflow | Optional. See the privacy inference below. | "Visitor Session Recording" in [free-for-dev][ffd] |
| Alert and SLO tool | Turns a metric into a page and tracks an error budget. | Prometheus Alertmanager, Sloth, Pyrra, Alerta | None. The email from the uptime monitor is the alert. | "Processing and Analyze and Act > Alerts" in [awesome-observability][obs] |
| Database monitor and query optimizer | Shows slow queries and missing indexes. | pgwatch, pgmetrics, postgres_exporter, PgHero, PEV2, pgtune, dexter | The Neon console (K). PEV2 to read one `EXPLAIN` plan. | "Monitoring" and "Optimization" in [awesome-postgres][pg] |
| API monitor | Checks that an API returns the correct body on a schedule. | Runscope, Ping-API, Streamdal, Checkly | Covered by the uptime monitor. | "API Monitoring" in [awesome-api-devtools][api] |
| Anomaly detection, GPU observability | Finds an odd pattern in metrics. Watches GPU hardware. | Prophet, ADTK, NVIDIA DCGM Exporter | None. | "Anomalies Detection" and "GPU Observability" in [awesome-observability][obs] |

#### H. Incidents

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| On-call and incident management | Routes an alert to the person on call and tracks the incident. | PagerDuty, Squadcast, OpsGenie, Grafana OnCall, incident.io | None. One developer is always the person on call. | "Incident Management / Incident Response / IT Alerting / On-Call" in [awesome-sre-tools][sret] |
| Status page | A public page that shows uptime and incidents. | Atlassian Statuspage, Cachet, Instatus, StatusPal, Uptime Kuma | Only when paying customers exist. | "Incident Communication" in [awesome-sre-tools][sret]. "Monitoring & Status Pages" in [awesome-selfhosted][sh] |
| Runbook and postmortem | A written procedure for a known fault, and a written review after a fault. | Markdown files. The lists give practices, not products. | One `docs/` page: rollback, migration recovery, Auth0 callback repair. | "On-Call" and "Post-Mortem" in [awesome-sre][sre] |
| IT service management | A ticket queue for operations requests. | ServiceNow, Jira Service Management, Zendesk | None. | "IT Service Management" in [awesome-sre-tools][sret] |
| AI SRE tool | An agent that examines an alert and proposes a cause. | Resolve.ai, HolmesGPT, Aurora | None. | "AI SRE Tools & SRE Copilots" in [awesome-sre-tools][sret] |

#### I. Database

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Migration tool | Applies ordered schema changes and records which ones ran. | flyway, sqitch, pgroll, node-pg-migrate (K), dbmate (K), Atlas (K) | The existing `npm run migrate` script with plain SQL files. No change necessary. | "Utilities" in [awesome-postgres][pg] |
| Schema diff and drift check | Compares two schemas, or the live schema with the files. Finds a manual change. | migra, pg-schema-diff, Bytebase, Atlas (K) | The existing `npm run check:schema` script. migra if a diff as SQL is necessary. | "Utilities" in [awesome-postgres][pg]. Bytebase under "CI and CD" in [free-for-dev][ffd] |
| ORM and query builder | Maps rows to objects, or builds SQL from typed code. | node-postgres (driver), Prisma (K), Drizzle (K), Kysely (K), Knex (K) | The Neon serverless driver with plain SQL (in use). | "Language bindings" in [awesome-postgres][pg]. The list has no ORM section. |
| GUI and CLI client | Reads and edits data by hand. | pgAdmin, DBeaver, Beekeeper Studio, Adminer, pgweb, psql, pgcli | The database tool in the JetBrains IDE (K), or psql. The Neon SQL editor (K). | "GUI" and "CLI" in [awesome-postgres][pg]. "Database Management" in [awesome-selfhosted][sh] |
| Seed and test-data tool | Fills a database with known or fake rows. | `@faker-js/faker` (K), pagila sample database, Neon branch from production (K) | A SQL seed file. | pagila under "Tutorials" in [awesome-postgres][pg]. No list names the kind. See Gaps. |
| Backup tool | Copies the database and restores it to a point in time. | Barman, pgBackRest, wal-g, pg_probackup, Databasus, `pg_dump` (K) | Neon point-in-time restore (K). A scheduled `pg_dump` to a second place as an extra copy. | "Backups" in [awesome-postgres][pg] |
| Managed Postgres host | Runs Postgres as a service. | Neon, Supabase, Aiven, Amazon RDS, Crunchy Bridge | Neon (in use) | "PaaS" in [awesome-postgres][pg]. "Managed Data Services" in [free-for-dev][ffd] |
| Connection pooler | Shares a small set of connections. Serverless functions open many short connections. | PgBouncer | The Neon pooled connection string or HTTP driver (K). | "Utilities" in [awesome-postgres][pg] |
| Database test framework | Unit tests that run inside Postgres. | pgTAP | None. The Vitest suite covers the SQL through the API. | "Extensions" in [awesome-postgres][pg] |
| High availability and Kubernetes operator | Fails over to a replica. | Patroni, repmgr, CloudNativePG | None. The host supplies it. | "High-Availability" and "Kubernetes" in [awesome-postgres][pg] |

#### J. API

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| API client | Sends a request by hand and saves it. | Postman, Insomnia, Hoppscotch, Hurl, Bruno, ATAC | Hurl or Bruno. Both keep requests as text files in git. The HTTP client in the JetBrains IDE (K). | "API Clients" in [awesome-api-devtools][api]. "API Development & Testing" in [awesome-devops][ad] |
| API specification language and tool | A machine-readable contract for the API, with an editor and a linter. | OpenAPI, JSON Schema, Swagger Editor, Spectral, Stoplight Studio | `@fastify/swagger` can emit OpenAPI from the route schemas (K). Spectral lints it. | "API Specification Languages" and "API Specification Tools" in [awesome-api-devtools][api] |
| Client and SDK generator | Writes client code from the specification. | OpenAPI Generator, Swagger CodeGen, AutoRest, openapi-typescript (K) | openapi-typescript for the Vue client, only after a specification exists (K). | "API Client Development Tools" in [awesome-api-devtools][api] |
| Mock server and request debugger | Returns fake responses or shows a request. | Prism, Mockoon, Beeceptor, MockBin, httpbin | None. The frontend tests already stub the API. | "API Debugging and Mocking" in [awesome-api-devtools][api] |
| Contract test and API test | Checks that the server obeys the specification. | Dredd, Hurl, Assertible, RestQA, Pact (K), Schemathesis (K) | None. One repository holds the client and the server, and one test run covers both. | "API Specification Tools" and "API Testing" in [awesome-api-devtools][api] |
| API documentation | Renders the specification as pages. | ReDoc, Swagger UI, Slate, Elements | Only when a third party calls the API. | "API Documentation" in [awesome-api-devtools][api] |
| API gateway | One entry point that does auth, limits and routes for many services. | Kong, Tyk, Traefik, Envoy | None. | "API Gateways" in [awesome-api-devtools][api]. "API Gateway" in [awesome-devops][ad] |
| API security audit | Scans the specification or the live API for weak points. | OpenAPI/Swagger File Security Audit, API Security Checklist, Ory Hydra | Read the API Security Checklist one time. | "API Security" in [awesome-api-devtools][api] |
| API developer portal | A site where external developers get keys and docs. | Tyk, APIMATIC, Zuplo | None. | "API Developer Portal" in [awesome-api-devtools][api] |

#### K. Identity and access

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Hosted identity provider | Login, signup and tokens as a service. | Auth0, Amazon Cognito, Okta, Clerk, Stytch, WorkOS | Auth0 (in use) | "Authentication and authorization" in [awesome-serverless][sls]. "Authentication, Authorization, and User Management" in [free-for-dev][ffd] |
| Self-hosted identity provider | The same, on your own server. | Keycloak, Authelia, Authentik, Zitadel, Dex | None. | "Identity & Access Management" in [awesome-devops][ad]. "Identity Management" in [awesome-selfhosted][sh] |
| Authorization engine | Decides what a logged-in user can do. | Ory Keto, Permify, Casdoor, Open Policy Agent | None. A role check in the route code is sufficient. | "Authentication and Authorization" in [awesome-platform-engineering][pe] |
| Deployment access control | Decides who can open a preview or production URL. | Vercel Deployment Protection | Vercel Authentication on previews (platform). | [Vercel docs][vdocs] |
| Password manager | Stores the credentials of the team. | Listed under "Password Managers" | The personal password manager of the developer. | "Password Managers" in [awesome-selfhosted][sh] |

#### L. Collaboration and planning

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Issue tracker and project management | Records what is owed and who does it. | Jira, Linear, Trello, Asana, GitHub Projects | The markdown backlog in the repository (in use). | "Project Management & Issue Tracking Software" in [awesome-sre-tools][sret]. "Software Development - Project Management" in [awesome-selfhosted][sh] |
| Bug tracker and user feedback | Collects defect reports, with device data. | Bugzilla, Mantis, Bugsee, Instabug | The error tracker covers this for one developer. | "Bug / Defect Tracking Software" in [awesome-sre-tools][sret] |
| Docs and wiki | Publishes team knowledge. | GitBook, Docusaurus, MkDocs, Docsify | Markdown in `docs/` (in use). | "Sharing" in [awesome-devops][ad]. "Wikis" in [awesome-selfhosted][sh]. "Development Portal and documentation" in [awesome-platform-engineering][pe] |
| Architecture decision record (ADR) | A short dated file for each design decision. | adr-tools (K), MADR (K), Log4brains (K) | `docs/notes/` already holds dated decision notes. | No list in this session names the kind. See Gaps. |
| Chat and ChatOps | Team chat, and bots that run operations from chat. | Slack, Mattermost, Rocket.Chat, Zulip | None. ntfy or email for an alert to a phone. | "Chat and ChatOps" in [awesome-devops][ad]. "ChatOps" in [awesome-devsecops][dso]. ntfy in [awesome-selfhosted][sh] |
| Localization management | Stores translations and syncs them with the code. | Listed under "Software Development - Localization" | None unless the app gets a second language. | [awesome-selfhosted][sh]. "Translation Management" in [free-for-dev][ffd] |

#### M. Platform engineering

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| Internal developer portal | A catalog of services, owners and docs. | Backstage, Port, OpsLevel, Cortex, Roadie | None. | "Internal Developer Portal" in [awesome-sre-tools][sret]. "Development Portal and documentation" in [awesome-platform-engineering][pe] |
| Internal developer platform | Self-service environments on top of the cloud. | Kratix, Qovery, OpenChoreo, Crossplane, KubeVela | None. Vercel is the platform. | "Internal Developer Platforms" in [awesome-devops][ad] and [awesome-platform-engineering][pe] |
| Engineering metrics (DORA) | Measures deploy frequency, lead time, failure rate and restore time. | Swarmia, LinearB (K), Apache DevLake (K), DX (K) | None. A count of production deploys from the Vercel dashboard is sufficient. | Swarmia under "Testing and Metrics" in [awesome-platform-engineering][pe] |

#### N. LLM-application operations

| Kind | Definition and problem | General examples | Fit for this stack | Source |
|---|---|---|---|---|
| LLM observability platform | Records each prompt, response, token count and cost. | Langfuse, Arize Phoenix, Helicone, OpenLIT, Opik | None today. The server has no LLM SDK. | "LLM & AI Observability > Platforms" in [awesome-observability][obs] |
| LLM instrumentation SDK | Emits OpenTelemetry spans for model calls. | OpenLLMetry | None today. | "LLM & AI Observability > Instrumentation & SDKs" in [awesome-observability][obs] |
| LLM cost and usage tracker | Reports spend per key, model or feature. | Aether, Manifest, onWatch | None today. | "LLM & AI Observability > Cost & Usage Tracking" in [awesome-observability][obs] |
| LLM gateway | One endpoint for many models, with budgets and fallbacks. | Vercel AI Gateway, LiteLLM (K), Portkey (K), OpenRouter (K) | Vercel AI Gateway is the first choice if the server calls a model later. | [Vercel docs][vdocs]. No awesome list in this session names the kind. |
| LLM eval platform | Scores model output against a test set. | promptfoo (K), Braintrust (K), LangSmith (K) | The other researcher covers eval as a test tool. | No list in this session names the kind. See Gaps. |

### Inferences

- The lists split security tools by the stage where the tool acts: code (SAST), dependencies (SCA), git history (secrets), build output (container), configuration (IaC), running app (DAST, WAF, RASP). A report can use the same six stages.
- The lists split observability by signal (logs, metrics, traces) and then by pipeline step (collect, transport, store, show, act). A hosted platform hides the pipeline steps, so only the signals matter for this stack.
- Several kinds sit on the border with the inner loop: load generators, API mock servers, contract tests, hosted coverage services and LLM eval. The report writer must give each one to a single section.

### Gaps

- No list that was read names these as a kind: release and version automation, changelog tools, license checkers, seed and test-data tools, ADR tools, real-user monitoring, LLM gateways, LLM eval platforms. The examples for them are (K).
- The fetch of [awesome-selfhosted][sh] returned the category headings and three categories of tools only. The tools under "Software Development - Feature Toggle", "Continuous Integration & Deployment", "Monitoring & Status Pages", "Ticketing" and "Wikis" were not read.
- No dedicated awesome list for feature flags was read. The fetch of the Awesome-LLMOps list returned no README text.
- [awesome-appsec][appsec] is a learning list. It has no SAST, DAST, SCA or secret-scan category.

## Which awesome lists are the primary sources for each kind?

### Takeaway

Six lists carry most of the taxonomy: awesome-devops, TaptuIT awesome-devsecops, awesome-observability, awesome-postgres, awesome-api-devtools and free-for-dev. awesome-sre and awesome-appsec are reading lists, not tool lists.

### Cited Findings

- awesome-ci is one flat table of CI services with a price column. It has no sub-categories. — [awesome-ci][ci]
- awesome-devops has 31 tool sections. They include Internal Developer Platforms, Container Image Registry, Artifact Repository, Continuous Integration & Delivery, Observability & Monitoring, Chaos Engineering, API Gateway, Code review, API Development & Testing, Chat and ChatOps, Secret Management, Security, Identity & Access Management and Sharing. — [awesome-devops][ad]
- The devsecops organization list groups tools as Dashboards, Automation, Hunting, Testing, Alerting, Threat Intelligence, Attack Modeling, Secret Management, Red Team, Visualization, Sharing and ChatOps. It has no SAST, DAST or SCA heading. — [awesome-devsecops][dso]
- The TaptuIT list has the modern split: Dependency Management, Dynamic Analysis, Infrastructure as Code Analysis, Intentionally Vulnerable Applications, Monitoring, Secrets Management, Secrets Scanning, Static Analysis, Supply Chain Security and Threat Modelling. — [TaptuIT awesome-devsecops][tdso]
- awesome-sre has practice sections (Monitoring & Observability & Alerting, On-Call, Post-Mortem, Capacity Planning, Service Level Agreement). It sends the reader to awesome-sre-tools for products. — [awesome-sre][sre]
- awesome-sre-tools follows the delivery cycle: Development, Continuous Testing, Continuous Integration, Continuous Delivery, Continuous Monitoring, Incident Management, Internal Developer Portal, AI SRE Tools & SRE Copilots. — [awesome-sre-tools][sret]
- awesome-observability has 18 sections. Section 10 is "LLM & AI Observability" with Platforms, Instrumentation & SDKs, and Cost & Usage Tracking. — [awesome-observability][obs]
- sbilly awesome-security has a Web section with Web Application Firewall, Scanning / Pentesting, Runtime Application Self-Protection and Development. — [awesome-security][sec]
- awesome-postgres sections: High-Availability, Backups, GUI, Distributions, CLI, Server, Monitoring, Extensions, Platforms, Work Queues, Optimization, Utilities, Language bindings, PaaS, Docker images, Kubernetes. Schema migration and diff tools sit under Utilities. — [awesome-postgres][pg]
- awesome-api-devtools has 19 sections, from API Specification Languages to API Developer Portal. — [awesome-api-devtools][api]
- awesome-serverless covers hosts, frameworks, security, CI/CD, monitoring, authentication, scheduling and databases for functions. — [awesome-serverless][sls]
- awesome-platform-engineering has 12 tool sections. It has no section for secrets, GitOps, CI/CD or DORA. Swarmia is the one engineering-metrics tool, under "Testing and Metrics". — [awesome-platform-engineering][pe]
- awesome-selfhosted has nine "Software Development" sub-categories: API Management, Continuous Integration & Deployment, FaaS & Serverless, Feature Toggle, IDE & Tools, Localization, Low Code, Project Management, Testing. — [awesome-selfhosted][sh]
- free-for-dev has 57 categories. The outer-loop ones are: Analytics, Artifact Repos, CDN and Protection, CI and CD, Code Quality, Crash and Exception Handling, Managed Data Services, Feature Toggles Management Platforms, Issue Tracking and Project Management, Log Management, Monitoring, PaaS, Security and PKI, Authentication/Authorization and User Management, Source Code Repos, Tools for Teams and Collaboration, Visitor Session Recording, Web Hosting. — [free-for-dev][ffd]

### Inferences

- Best single source per group: integrate → awesome-ci and awesome-sre-tools. Security → TaptuIT awesome-devsecops. Observability → awesome-observability. Database → awesome-postgres. API → awesome-api-devtools. Incidents and portals → awesome-sre-tools. Prices → free-for-dev.
- free-for-dev has no status-page category. Status pages appear only in awesome-sre-tools and awesome-selfhosted.

### Gaps

- The last-update date of each list was not visible in the fetched pages. awesome-ci and awesome-devops show a 2026 footer only.
- awesome-rest was not read. awesome-api-devtools was read in its place.

## What is the smallest tool per kind that gives value to a one-developer project with no CI, and what does it cost?

### Takeaway

A no-cost set covers the real gaps: Sentry, UptimeRobot, Gitleaks, `npm audit`, Dependabot or Renovate, Semgrep and a securityheaders.io scan. Every other useful kind is already a feature of Vercel, GitHub, Neon or Auth0.

### Cited Findings

| Kind | Smallest tool | Stated cost or free tier | Source |
|---|---|---|---|
| Error tracking | Sentry | "Free for 5k errors per month/ 1 user" | [free-for-dev][ffd] |
| Error tracking, other options | Rollbar, Honeybadger, Bugsink | 5,000 errors per month. 12,000 errors per month. 15,000 errors per month for one user. | [free-for-dev][ffd] |
| Uptime monitor | UptimeRobot | 50 monitors, 5-minute interval | [free-for-dev][ffd] |
| Uptime monitor, other options | Better Stack, Checkly | Ten monitors at 3-minute interval. 10k API and 1.5k browser check runs. | [free-for-dev][ffd] |
| Cron heartbeat | Healthchecks.io | "Free for up to 20 checks." | [free-for-dev][ffd] |
| CI | GitHub Actions | GitHub Free: "$12 USD of included compute usage per month". Standard runners are free for public repositories. | [GitHub plans][gh] |
| Dependency alerts | Dependabot alerts | Included in GitHub Free | [GitHub plans][gh] |
| SCA | `npm audit` | No cost. It is part of npm (K). | Named in [TaptuIT awesome-devsecops][tdso] |
| Secret scan | Gitleaks | No cost. Open source (K). | Named in [TaptuIT awesome-devsecops][tdso] |
| Secret scan, hosted | GitGuardian | Free for teams of 25 developers or fewer | [free-for-dev][ffd] |
| SAST | Semgrep | Free for up to 10 contributors and 10 private repositories | [free-for-dev][ffd] |
| Security bundle | Aikido | Free: two users, 10 repositories, 1 cloud, 2 containers, 1 domain | [free-for-dev][ffd] |
| Header check | securityheaders.io, Qualys SSL Labs | No cost stated in the list. Free web scans (K). | [awesome-appsec][appsec] |
| Secret manager | Doppler, Infisical | Free for five users. Free for up to 5 developers. | [free-for-dev][ffd] |
| Feature flags | GrowthBook, ConfigCat, Statsig | 3 users with unlimited flags. 10 flags, two environments, 5 million requests per month. Unlimited flags with 1 million events per month. | [free-for-dev][ffd] |
| Logs beyond Vercel | Grafana Cloud, Better Stack Logs | 50 GB with 14 days retention. 3 GB retained for three days. | [free-for-dev][ffd] |
| Product analytics | PostHog | Free for up to 1 million tracked events per month | [free-for-dev][ffd] |
| Session replay | Microsoft Clarity | "no traffic limits" | [free-for-dev][ffd] |
| Session replay, other options | LogRocket, FullStory | 1,000 sessions per month each | [free-for-dev][ffd] |
| Postgres host | Neon | 0.5 GB of storage per project and 100 projects | [free-for-dev][ffd] |
| Identity | Auth0 | 25,000 monthly active users | [free-for-dev][ffd] |
| Review bot | CodeRabbit | "200 files/hour, 3 reviews per hour, and 50 conversations/hour" | [free-for-dev][ffd] |
| Coverage service | Codecov | "free for Open Source and one free private repo" | [free-for-dev][ffd] |
| Package registry | GitHub Packages | "500 MB GitHub Packages storage" | [GitHub plans][gh] |
| Cloud dev environment | GitHub Codespaces | "120 GitHub Codespaces core hours per month" | [GitHub plans][gh] |
| APM | New Relic | 100 GB per month of data ingest and one full-access user | [free-for-dev][ffd] |

- Source conflict: awesome-ci gives the CircleCI free tier as "one container". free-for-dev gives "up to 6,000 minutes/month". free-for-dev has the more recent wording. — [awesome-ci][ci]; contradicted by [free-for-dev][ffd]
- Source conflict: the GitHub plans page states a dollar allowance for Actions ("$12 USD of included compute usage per month"). Older material, and the memory of the researcher (K), state 2,000 minutes per month for private repositories. Verify on the GitHub billing page before the report quotes a number. — [GitHub plans][gh]

### Inferences

- Order of value for this stack, highest first: (1) error tracking, (2) uptime monitor, (3) secret scan, (4) dependency alerts and `npm audit`, (5) header check, (6) SAST. The first two are the only kinds where the stack is blind today.
- A secret scanner and `npm audit` do not need CI. Both run from a git hook or from one npm script on the developer machine. That fits the decision to skip CI.
- Session replay records what a candidate types in an assessment. For an HR assessment product that is a privacy cost. The report must name it with the recommendation.
- Vercel Speed Insights and Web Analytics remove the need for a separate RUM tool and a separate page-view tool at this size.

### Gaps

- The free-for-dev sections "Issue Tracking and Project Management", "Source Code Repos", "Testing", "Tools for Teams and Collaboration" and "Generative AI" were not returned by the fetch. No limits for those are in these notes.
- Prices from the vendor pages of Sentry, UptimeRobot, Semgrep and Neon were not read. The figures are the ones that free-for-dev states.
- The GitHub plans page does not mention secret scanning, push protection, CodeQL or merge queue. Their free availability on private repositories is not confirmed.
- No source was read for the Renovate price or the Socket price.

## Which kinds only pay off for a team or at scale?

### Takeaway

About 30 of the kinds solve a coordination problem between people or between services. One developer with one service has neither problem.

### Cited Findings

- Merge queue: Mergify is listed as free for public GitHub repositories only. — [free-for-dev][ffd]
- Internal developer portals (Port, Backstage, OpsLevel, Cortex) form their own section, next to incident tools and AI SRE tools. — [awesome-sre-tools][sret]
- On-call products (PagerDuty, Squadcast, OpsGenie, Grafana OnCall, incident.io) and IT service management (ServiceNow, Jira Service Management) are listed as separate kinds. — [awesome-sre-tools][sret]
- Container orchestration (Kubernetes, Docker Swarm, Apache Mesos), service mesh (Istio, Linkerd), service discovery (Consul) and chaos engineering (Chaos Monkey, Chaos Mesh) each have a section. — [awesome-devops][ad], [awesome-sre-tools][sret]
- IaC pull-request automation (Atlantis, Digger, Terrateam) and IaC scanners (Checkov, KICS, tfsec) are listed under platform tools. — [awesome-platform-engineering][pe]
- Engineering metrics: Swarmia is the one entry. — [awesome-platform-engineering][pe]
- CI test analytics (Buildkite Test Analytics, BuildPulse) and remote build cache (Nx Cloud) are listed with free tiers that count CI minutes or contributors. — [free-for-dev][ffd]
- Security operations kinds (Hunting, Alerting, Threat Intelligence, Red Team) fill most of the devsecops organization list. — [awesome-devsecops][dso]
- Postgres high availability (Patroni, repmgr) and Kubernetes operators (CloudNativePG) have their own sections. — [awesome-postgres][pg]
- API gateways and API developer portals have their own sections. — [awesome-api-devtools][api]

### Inferences

- Team or scale only: merge queue, internal developer portal and platform, DORA metrics, on-call rotation, IT service management, AI SRE tools, container orchestration, service mesh, service discovery, chaos engineering, IaC automation, IaC and container scanners, artifact and image registries, API gateway, API developer portal, contract tests between teams, SIEM and security operations, RASP, alert and SLO tools, APM suites, anomaly detection, Postgres HA and operators, CI test analytics, remote build cache, chat and ChatOps, self-hosted identity, authorization engines, status page.
- Pays off later on a named trigger: CI (a second contributor, or a regression that the local run missed). Release automation (a published package). Traces (a slow request with no clear cause). Feature flag service (a percentage rollout). Status page (paying customers). OpenAPI and API docs (a third-party client). LLM observability and gateway (the server calls a model).
- The project already skips CI on purpose. The same reason applies to every kind in the first list.

### Gaps

- No list states a team size at which a kind starts to pay off. The split above is an inference of the researcher.

## What does Vercel already supply as a platform feature?

### Takeaway

Vercel supplies continuous delivery, preview environments, rollback, logs, basic observability, web analytics, real-user speed data, cron, a firewall with DDoS mitigation, feature flags, environment variables, TLS and an AI gateway. The Hobby limits are tight in three places: one hour of logs, no log drains and one cron run per day.

### Cited Findings

- Deploy from Git: "Connect GitHub, GitLab, or Bitbucket to deploy on every push, with a preview URL for every branch." — [Vercel docs][vdocs]
- Instant Rollback: "Revert production to a previous deployment without a rebuild when something breaks." — [Vercel docs][vdocs]
- Rolling Releases send a new deployment to a percentage of traffic. They are a Pro and Enterprise feature. — [Vercel docs][vdocs]
- Feature Flags: "Roll out a feature to a percentage of users, then turn it on or off without a new deployment." — [Vercel docs][vdocs]
- Observability: "Monitor traffic, function performance, and errors with framework-aware insights". — [Vercel docs][vdocs]
- Security features: Web Application Firewall (custom rules, IP blocks, managed rulesets), Bot Management, BotID and Deployment Protection (Vercel Authentication, passwords, trusted IPs). — [Vercel docs][vdocs]
- Environments: local, preview, production and custom environments, each with its own variables. — [Vercel docs][vdocs]
- Domains: automatic SSL certificates. CDN: cache, compression and routes. — [Vercel docs][vdocs]
- AI Gateway: one endpoint for "400+ models", "with budgets, fallbacks, and usage monitoring". — [Vercel docs][vdocs]
- Hobby plan ($0): unlimited deployments, 50K Web Analytics events per month, Speed Insights at 10K events per team per rolling 30 days, 1 hour of runtime logs, cron jobs included, Observability included. — [Vercel pricing][vprice]
- Hobby firewall: up to 3 custom rules, up to 10 IP blocks, 1M rate-limit requests per month, automated DDoS mitigation. The OWASP managed ruleset is not available. — [Vercel pricing][vprice]
- Hobby does not have log drains, Observability Plus, password protection or SSO-protected previews. — [Vercel pricing][vprice]
- Hobby function limits: 1M invocations per month, 4 hours of Active CPU per month, 360 GB-hours of provisioned memory per month. Fast Data Transfer: first 100 GB. — [Vercel pricing][vprice], [Vercel fair use][vfair]
- Vercel can pause a Hobby team that exceeds its included usage. A paused Hobby team does not resume on its own. — [Vercel fair use][vfair]
- Pro plan: $20 per month with a $20 usage credit. Runtime logs for 1 day, or 30 days with Observability Plus. Log drains at $0.50 per GB. Web Analytics at $3 per 100K events. Password protection at $20 per project per month. — [Vercel pricing][vprice]
- Cron on Hobby: 100 cron jobs per project, minimum interval once per day, precision per hour (±59 minutes). Cron on Pro: once per minute. A more frequent expression on Hobby fails the deployment. — [Vercel cron pricing][vcron]
- The cron page calls Cron Jobs "a legacy feature" that "will be migrated to Schedules in the future". — [Vercel cron pricing][vcron]

### Inferences

| Tool kind | Vercel feature | Separate tool still necessary? |
|---|---|---|
| Continuous delivery | Deploy from Git | No |
| Preview environment | Preview URL per branch | No |
| Rollback | Instant Rollback | No |
| Progressive delivery | Rolling Releases (Pro) | No at this size |
| Logs | Runtime logs | Yes, if a fault must be examined after one hour on Hobby. An error tracker fills most of this gap. |
| Metrics | Observability | No |
| Error tracking | Observability shows error rates, not grouped stack traces with releases (K) | Yes: Sentry |
| Uptime monitor | None found in the docs index | Yes: UptimeRobot |
| Real-user monitoring | Speed Insights | No |
| Web analytics | Web Analytics | No, until funnels are necessary |
| Session replay | None found | Optional |
| Scheduler | Cron Jobs, then Schedules | No, if one run per day is sufficient on Hobby |
| WAF and DDoS | Vercel Firewall | No |
| Feature flags | Vercel Flags | No |
| Secret and config store | Environment variables per environment | No |
| TLS and CDN | Domains and CDN | No |
| CI checks | None. Vercel runs the build, not the test suite. | Yes, if CI is ever wanted: GitHub Actions |
| Dependency, SAST and secret scans | None | Yes: GitHub and local tools |
| Database migration and backup | None. The database is a Marketplace partner product (K). | Yes: the repository scripts and Neon |
| LLM gateway | AI Gateway | No, if the server calls a model later |

- The three Hobby limits that can force a paid plan or an outside tool are log retention, log drains and cron frequency.

### Gaps

- The Hobby non-commercial rule was not found on the pricing page or on the fair-use page. The researcher recalls that the Hobby plan is for personal, non-commercial use (K). An HR assessment product that earns money needs the Pro plan if that rule holds. Verify at `vercel.com/docs/plans/hobby`.
- The docs index does not name log drains, OpenTelemetry trace export, Skew Protection, Checks, the Toolbar or Marketplace storage. They were not verified in this session.
- The limits of Vercel Flags on Hobby were not read.

[ci]: https://github.com/ligurio/awesome-ci
[ad]: https://github.com/wmariuss/awesome-devops
[dso]: https://github.com/devsecops/awesome-devsecops
[tdso]: https://github.com/TaptuIT/awesome-devsecops
[sre]: https://github.com/dastergon/awesome-sre
[sret]: https://github.com/SquadcastHub/awesome-sre-tools
[obs]: https://github.com/adriannovegil/awesome-observability
[sec]: https://github.com/sbilly/awesome-security
[appsec]: https://github.com/paragonie/awesome-appsec
[pg]: https://github.com/dhamaniasad/awesome-postgres
[api]: https://github.com/yosriady/awesome-api-devtools
[sls]: https://github.com/anaibol/awesome-serverless
[pe]: https://github.com/shospodarets/awesome-platform-engineering
[sh]: https://github.com/awesome-selfhosted/awesome-selfhosted
[ffd]: https://github.com/ripienaar/free-for-dev
[vdocs]: https://vercel.com/docs
[vprice]: https://vercel.com/pricing
[vcron]: https://vercel.com/docs/cron-jobs/usage-and-pricing
[vfair]: https://vercel.com/docs/limits/fair-use-guidelines
[gh]: https://docs.github.com/en/get-started/learning-about-github/githubs-plans
