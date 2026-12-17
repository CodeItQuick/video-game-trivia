# Taxonomy of developer tool kinds, from curated "awesome" lists and landscape maps (December 2026)

Source keys used in these notes:

| Key | Source | URL |
|---|---|---|
| A | `sindresorhus/awesome` (the meta-list) | https://github.com/sindresorhus/awesome |
| D | `devtoolsd/awesome-devtools` | https://github.com/devtoolsd/awesome-devtools |
| DX | `workos/awesome-developer-experience` | https://github.com/workos/awesome-developer-experience |
| C | `agarrharr/awesome-cli-apps` | https://github.com/agarrharr/awesome-cli-apps |
| F | `ripienaar/free-for-dev` | https://github.com/ripienaar/free-for-dev |
| SH | `awesome-selfhosted/awesome-selfhosted` | https://github.com/awesome-selfhosted/awesome-selfhosted |
| SA | `awesome-foss/awesome-sysadmin` | https://github.com/awesome-foss/awesome-sysadmin |
| AI | `jamesmurdza/awesome-ai-devtools` | https://github.com/jamesmurdza/awesome-ai-devtools |
| L | `tensorchord/Awesome-LLMOps` | https://github.com/tensorchord/Awesome-LLMOps |
| M | `punkpeye/awesome-mcp-servers` | https://github.com/punkpeye/awesome-mcp-servers |
| CN | CNCF Cloud Native Landscape (read through two secondary summaries) | https://landscape.cncf.io |
| SS | StackShare tool layers | https://stackshare.io/docs/tools/browsing |
| SO25 | Stack Overflow Developer Survey 2025, Technology | https://survey.stackoverflow.co/2025/technology |
| SO26 | Stack Overflow Developer Survey 2026, Technology | https://survey.stackoverflow.co/2026/technology |

All lists were read on 2026-12-17. The raw README of each GitHub list was the source, not a third-party article.

## What sections does the main meta-list `sindresorhus/awesome` use for developer-related topics?

### Takeaway
The meta-list has 27 top-level sections, and it groups by technology and topic, not by lifecycle stage. Many tool kinds (CI/CD, SRE, ChatOps, AI coding agents) have no section of their own and sit in "Miscellaneous".

### Cited Findings
- The top-level sections, in order, are: Platforms, Programming Languages, Front-End Development, Back-End Development, Computer Science, Big Data, Theory, Books, Editors, Gaming, Development Environment, Entertainment, Databases, Media, Learn, Security, Content Management Systems, Hardware, Business, Work, Networking, Decentralized Systems, Health and Social Science, Events, Testing, Miscellaneous, Related. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Platforms** lists runtimes, operating systems and clouds: Node.js, iOS, Android, Electron, React Native, Linux, Containers, eBPF, macOS, JVM, Amazon Web Services, Windows, Heroku, .NET, DigitalOcean, Flutter, Firebase, Cloudflare, Deno, Nix, Low Code, Capacitor, Backstage. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Programming Languages** lists one sub-list per language, plus language tools such as npm, AVA, ESLint, npm scripts, Composer, CMake and Typing (Python). — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Front-End Development** lists frameworks and browser tools: ES6 Tools, Web Performance Optimization, Web Tools, CSS, React, Angular, Vue.js, Svelte, Next.js, Chrome DevTools, PostCSS, Sass, Browserify, Storybook, Tailwind CSS, Web Accessibility, Design systems, Static Website Services, WebAssembly. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Back-End Development** mixes web frameworks with infrastructure tools: Flask, Rails, Laravel, FastAPI, Docker, Vagrant, nginx, Kubernetes, Serverless Framework, Terraform, CDK, IAM, Kustomize, OpenTofu. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Editors** lists Sublime Text, Vim, Neovim, Emacs and Visual Studio Code. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Development Environment** lists: Quick Look Plugins, Dev Env, Dotfiles, Shell, Fish, Command-Line Apps, ZSH Plugins, GitHub, Browser Extensions, Cheat Sheet, Pinned Gists, Git Cheat Sheet & Git Flow, Git Tips, Git Add-ons, Git Hooks, SSH, FOSS for Developers, Hyper, Terminals Are Sexy, GitHub Actions, WezTerm. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Databases** lists: Database, MySQL, SQLAlchemy, InfluxDB, Neo4j, MongoDB, RethinkDB, TinkerPop, PostgreSQL, CouchDB, HBase, NoSQL Guides, Database Tools, TypeDB, Supabase, PocketBase, Neon. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Security** lists: Application Security, Security, CTF, Malware Analysis, Android Security, Hacking, Honeypots, Incident Response, Web Security, Cybersecurity Blue Team, Fuzzing, Embedded and IoT Security, GDPR, DevSecOps, Password Cracking, Suricata, Prompt Injection, Detection Engineering, CI/CD Attacks, OpenID Connect. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Testing** lists: Testing, Visual Regression Testing, Selenium, Appium, TAP, JMeter, k6, Playwright, Quality Assurance Roadmap, Gatling, CodeRabbit. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Computer Science** holds "Static Analysis & Code Quality", "Generative AI", "Conversational AI", Machine Learning and Deep Learning. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Big Data** lists: Big Data, Public Datasets, Hadoop, Data Engineering, Streaming, Apache Spark, Qlik, Splunk, Network Analysis. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Networking** lists: PCAPTools, Real-Time Communications, SNMP, Scapy, Cilium. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Content Management Systems** lists: Umbraco, Refinery CMS, Wagtail, Textpattern, Drupal, Craft CMS, Sitecore, Silverstripe CMS, Directus, Plone, Payload. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- **Miscellaneous** holds many developer tool kinds that have no section: JSON, CSV, Analytics, REST, Continuous Integration and Continuous Delivery, Services Engineering, Free for Developers, Boilerplate Projects, Readme, Self Hosted, Gulp, GraphQL, Data Visualization, Microservices, Site Reliability Engineering, DTrace, ChatOps, Domain-Driven Design, Markdown, Prometheus, Jupyter, Prisma, Software Architecture, Ansible, Read the Docs, Regex, Event-Driven Architecture, ChatGPT, Claude Code, Gemini CLI, Copilot Agents. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)

### Inferences
- The meta-list has no section named "DevOps", "CI/CD", "Observability" or "AI". The summary in the research brief that named "DevOps" as a section is not correct for the December 2026 README.
- The meta-list puts infrastructure tools (Docker, Kubernetes, Terraform) under "Back-End Development". Other lists put the same tools under "DevOps" (D, C, SS) or "Provisioning" and "Orchestration" (CN).
- The meta-list puts CodeRabbit, an AI pull-request review bot, under "Testing". The AI list (AI) puts it under "PR & Code Review Bots".
- The meta-list puts "Static Analysis & Code Quality" under "Computer Science". F gives "Code Quality" its own section.
- Backstage, an internal developer portal, sits under "Platforms" next to Node.js and iOS. The meta-list has no "platform engineering" section.

### Gaps
- The fetch tool returned entry names only. The one-line description that the README gives for each entry was not captured.
- The date on which each entry was added was not checked. The git history of the README holds that fact.

## What categories do general developer-tool lists use?

### Takeaway
The general lists agree on a core of about 12 kinds (editors, CLI tools, version control, testing, CI/CD, DevOps and infrastructure, databases, APIs and backends, monitoring, security, docs, design). They disagree on the edges: `free-for-dev` lists 57 kinds of hosted service, and `awesome-developer-experience` does not group by kind at all.

### Cited Findings

**`devtoolsd/awesome-devtools` (13 categories)**
- Analytics Tools (Plausible, umami). Cloud Platforms (Vercel, Netlify, AWS). AI Coding Tools (Cursor, GitHub Copilot, Windsurf). IDEs & Code Editors (VSCode, IntelliJ IDEA, Neovim). CLIs & Terminal Tools (Fig, Warp, tldr). DevOps & Infrastructure (Docker, Kubernetes, Terraform). APIs & Backends (Firebase, Supabase, Hasura). Design & UI Tools (Figma, Penpot, Storybook). Testing & Quality (Jest, Playwright, Cypress). Docs & Knowledge (Docusaurus, Notion, GitBook). Browser Extensions (React Developer Tools, Redux DevTools, Wappalyzer). Productivity & Misc (Raycast, Linear, Alfred). Database Migrations & DevOps (Liquibase, Flyway, Bytebase). — [devtoolsd/awesome-devtools](https://github.com/devtoolsd/awesome-devtools)

**Other lists with the name awesome-devtools (search snippet only, not read in full)**
- `athivvat/awesome-devtools` uses categories that include Admin Dashboard, Analytics Tools, Artificial Intelligence & Machine Learning, Authentication, Backend, Business Operation, CMS, Code Analysis, CRM and Dashboard. — [athivvat/awesome-devtools](https://github.com/athivvat/awesome-devtools)
- `el1fe/awesome-developer-tools` uses categories that include Git & Version Control, Monitoring and Deployment. — [ecosyste.ms index](https://awesome.ecosyste.ms/lists/el1fe%2Fawesome-developer-tools)
- No single repository is the canonical "awesome-devtools". At least five repositories use the name. — [devtoolsd](https://github.com/devtoolsd/awesome-devtools); [athivvat](https://github.com/athivvat/awesome-devtools); [markodenic](https://github.com/markodenic/awesome-devtools); [aswsub](https://github.com/aswsub/awesome-devtools)

**`workos/awesome-developer-experience`**
- The sections are Articles, Events, Jobs, Products, Research and Videos. "Products" is grouped by era (2000-2009, 2010-2013, 2014-2017, 2018-Current), not by kind. Examples are GitHub, Heroku, JetBrains, Stripe, Docker, Sentry, GitLab, Postman, Netlify, Gitpod, Railway and Raycast. — [workos/awesome-developer-experience](https://github.com/workos/awesome-developer-experience)

**`agarrharr/awesome-cli-apps`**
- Top-level sections: Entertainment, Development, Productivity, Utilities, Command Line Learning, Data Manipulation, Files and Directories, Version Control, Images, Screensavers, Graphics, Just for Fun, AI. — [agarrharr/awesome-cli-apps](https://github.com/agarrharr/awesome-cli-apps)
- "Development" subsections with examples: Text Editors (vim, neovim, helix). Frontend Development (caniuse-cmd, surge). Public localhost (localtunnel, ngrok). Mobile Development (mobicon-cli, deviceframe). Database (mycli, pgcli, usql). Devops (k9s, pm2, s3cmd). Docker (lazydocker, dockly, ctop). Release (release-it, clog, np). Npm (npm-name-cli, npm-check-updates). Boilerplate (yo, boilr, cookiecutter). HTTP Server (serve, shell2http). HTTP Client (HTTPie, curlie, ATAC). Testing (shellspec, bats-core, loadtest). — [agarrharr/awesome-cli-apps](https://github.com/agarrharr/awesome-cli-apps)
- Other developer-relevant subsections: Utilities > Terminal Sharing Utilities, SSH, Network Utilities, Shell Utilities, Markdown, Security, Backup. Data Manipulation > Processors, JSON, YAML, Columns, Text. Files and Directories > Search, Directory Navigation. Version Control > Git, GitHub. AI > Agents, LLM Interaction. — [agarrharr/awesome-cli-apps](https://github.com/agarrharr/awesome-cli-apps)

**`ripienaar/free-for-dev` (57 table-of-contents entries, hosted services with a free tier)**
- The entries, in order: Major Cloud Providers' Always-Free Limits. Cloud management solutions. Analytics, Events, and Statistics. APIs, Data and ML. Artifact Repos. BaaS. Low-code Platform. CDN and Protection. CI and CD. CMS. Code Generation. Code Quality. Code Search and Browsing. Crash and Exception Handling. Data Visualization on Maps. Managed Data Services. Design and UI. Dev Blogging Sites. DNS. Docker Related. Domain. Education and Career Development. Email. Feature Toggles Management Platforms. Font. Forms. Generative AI. IaaS. IDE and Code Editing. International Mobile Number Verification API and SDK. Issue Tracking and Project Management. Log Management. Mobile App Distribution and Feedback. Management Systems. Messaging and Streaming. Miscellaneous. Monitoring. PaaS. Package Build System. Payment and Billing Integration. Privacy Management. Screenshot APIs. Flutter Related and Building IOS Apps without Mac. Search. Security and PKI. Authentication, Authorization, and User Management. Source Code Repos. Storage and Media Processing. Tunneling, WebRTC, Web Socket Servers and Other Routers. Testing. Tools for Teams and Collaboration. Translation Management. Visitor Session Recording. Web Hosting. Commenting Platforms. Remote Desktop Tools. Other Free Resources. — [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev)
- Examples that the list names: Cloud management solutions (Brainboard, Pulumi, scalr.com). Artifact Repos (Gemfury, jitpack.io, repsy.io). CI and CD (CircleCI, Buildkite, bitrise.io). CMS (Contentful, Cosmic, Sanity.io). Code Quality (codacy.com, codecov.io, CodeFactor). Code Search and Browsing (libraries.io). Source Code Repos (Bitbucket, Codeberg, GitHub). Testing (Appetize, Argos, Checkly). Tools for Teams and Collaboration (Discord, Miro, Notion). Authentication (Aserto, asgardeo.io). Mobile App Distribution (Diawi). Messaging and Streaming (Ably, cloudamqp.com). Log Management (bugfender.com, logflare.app). Translation Management (crowdin.com). Crash and Exception Handling (Axiom, Bugsink, bugsnag.com). Search (algolia.com, bonsai.io). Feature Toggles (ConfigCat). Generative AI (Arize AX, Braintrust). CDN (bootstrapcdn.com, CacheFly, cdnjs.com). PaaS (appwrite, anvil.works). BaaS (back4app.com, backendless.com). Low-code Platform (appsmith, BudiBase). Security and PKI (aikido.dev). — [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev)

**`awesome-selfhosted` (software-development sections only)**
- The "Software Development" section has nine subsections: API Management, Continuous Integration & Deployment, FaaS & Serverless, Feature Toggle, IDE & Tools, Localization, Low Code, Project Management, Testing. — [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted)
- Other top-level categories that developers use: Analytics, Automation, Database Management, DNS, Federated Identity & Authentication, Generative Artificial Intelligence (GenAI), Identity Management, Knowledge Management Tools, Monitoring & Status Pages, Network Utilities, Password Managers, Pastebins, Proxy, Remote Access, Search Engines, Static Site Generators, Ticketing, Time Tracking, VPN, Web Servers, Wikis. — [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted)

**`awesome-sysadmin`**
- Categories with examples: Automation (Apache Ant, Bazel). Backups (Restic, BorgBackup). Build and software organization tools (EasyBuild, Spack). ChatOps (Eggdrop, Errbot). Configuration Management (Ansible, Salt). Configuration Management Database (i-doit, iTop). Continuous Integration & Continuous Deployment (ArgoCD, Jenkins). Control Panels (Cockpit, Webmin). Deployment Automation (Capistrano, Fabric). Diagramming (Diagrams.net, Mermaid). Distributed Filesystems (Ceph, GlusterFS). DNS - Control Panels & Domain Management (DNSControl). DNS - Servers (Bind, CoreDNS). Editors (Vim, GNU Emacs). Identity Management - LDAP (OpenLDAP). Identity Management - Single Sign-On (Authelia, KeyCloak). IT Asset Management (GLPI, Snipe IT). Log Management (Fluentd, rsyslog). Metrics & Metric Collection (Grafana, Collectd). Monitoring & Status Pages (Nagios, Uptime Kuma). Network Configuration Management (GNS3, Oxidized). PaaS (CapRover, Dokku). Packaging (aptly, fpm). Queuing (ActiveMQ, NSQ). Remote Desktop Clients (Remmina, TigerVNC). Router (OpenWrt, OPNsense). Service Discovery (Consul, etcd). Software Containers (Docker, Podman). Time Servers (Chrony, NTPsec). Troubleshooting (mtr, Wireshark). Version control (Git, Mercurial). Virtualization (QEMU, Proxmox VE). VPN (WireGuard, OpenVPN). — [awesome-sysadmin](https://github.com/awesome-foss/awesome-sysadmin)
- The list has headings for Cloud Computing, Code Review, Databases, Project Management and Web, and each one points to another list (the Cloud Native Landscape, awesome-selfhosted, dbdb.io) with no tools of its own. — [awesome-sysadmin](https://github.com/awesome-foss/awesome-sysadmin)

### Inferences
- `awesome-sysadmin` files Bazel under "Automation" with Apache Ant. That is the "build system" kind. F names the hosted form of this kind "Package Build System". A does not name the kind and lists single build tools (CMake, Gulp) in different sections.
- F is the widest list by count of kinds. It adds the "third-party service that an app calls" kinds that the tool lists omit: payment, email, forms, SMS verification, screenshot APIs, fonts, commenting platforms.
- DX gives no taxonomy. It is useful only as a list of well-known products.
- "Code review" exists as a named kind only as an empty pointer in SA. The hosted lists fold it into "Source Code Repos" (F) or "Code Quality" (F).

### Gaps
- The fetch tool did not reach the tool entries in the "Software Development" section of `awesome-selfhosted`. The subsection names are verified. The example tools are not.
- The last third of the `free-for-dev` README was not read. All 57 section names come from its table of contents, but about 30 sections have no verified example in these notes.
- `athivvat/awesome-devtools` and `el1fe/awesome-developer-tools` were seen only as search snippets. Their category lists here are partial.

## What categories do landscape maps use?

### Takeaway
The landscape maps use a small number of layers. CNCF uses six infrastructure layers with about 25 subcategories, StackShare uses four layers, and the Stack Overflow survey uses about ten technology sections. None of the three is a full map of developer tools.

### Cited Findings

**CNCF Cloud Native Landscape**
- The landscape has six categories: Provisioning, Runtime, Orchestration & Management, App Definition & Development, Observability & Analysis, Platforms. — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape); [blog summary dated 2024-10-21](https://seifrajhi.github.io/blog/cloud-native-landscape)
- Provisioning: Automation & Configuration, Container Registry (Harbor), Security & Compliance, Key Management. — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape)
- Runtime: Container Runtime (Docker, containerd, CRI-O), Cloud Native Storage, Cloud Native Network (Calico). — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape)
- Orchestration & Management: Scheduling & Orchestration (Kubernetes), Coordination & Service Discovery (CoreDNS), Remote Procedure Call (gRPC), Service Proxy, API Gateway, Service Mesh (Linkerd). — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape)
- App Definition & Development: Database (Vitess), Streaming & Messaging (NATS), Application Definition & Image Build (Helm), Continuous Integration & Delivery (Argo CD, Tekton). — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape); [blog summary](https://seifrajhi.github.io/blog/cloud-native-landscape)
- Observability & Analysis: Monitoring (Prometheus, Thanos, Grafana), Logging, Tracing, Chaos Engineering. — [blog summary](https://seifrajhi.github.io/blog/cloud-native-landscape)
- Platforms: Certified Kubernetes - Distribution (Red Hat OpenShift), Certified Kubernetes - Hosted (Google Kubernetes Engine, Amazon EKS), Certified Kubernetes - Installer, PaaS/Container Service (Heroku). — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape)
- Some descriptions add a separate "Serverless" category to the six layers. — [search summary of The New Stack and CNCF sources](https://thenewstack.io/an-introduction-to-the-cloud-native-landscape/)
- Container Registry moved from App Definition & Development to Provisioning in an earlier revision. — [Medium, landscape anniversary article](https://medium.com/memory-leak/cloud-native-landscape-celebrates-first-anniversary-69a4eb829505)

**StackShare**
- StackShare uses four layers: Application & Data, Utilities, DevOps, Business Tools. — [StackShare browsing guide](https://stackshare.io/docs/tools/browsing)
- Application & Data covers programming languages, frameworks, databases and libraries. DevOps covers CI/CD pipelines, containers, infrastructure as code and deployment platforms. — [StackShare browsing guide](https://stackshare.io/docs/tools/browsing)
- The browsing guide puts testing frameworks, monitoring, error tracking, analytics and developer productivity tools under Utilities. The listing guide describes Utilities as testing, monitoring and analytics tools, and it puts productivity and communication tools under Business Tools. — [StackShare browsing guide](https://stackshare.io/docs/tools/browsing); [StackShare listing guide](https://stackshare.io/docs/tools/managing-listings)

**Stack Overflow Developer Survey 2025, Technology page**
- The "Most popular technologies" subsections are: Programming, scripting, and markup languages. Databases. Cloud development. Web frameworks and technologies. Dev IDEs. Stack Overflow tags. Community platforms. Large language models. Code documentation and collaboration tools. — [SO 2025](https://survey.stackoverflow.co/2025/technology)
- "Cloud development" mixes containers, package managers and clouds: Docker 71.1%, npm 56.8%, Amazon Web Services 43.3%, Pip 40.9%. — [SO 2025](https://survey.stackoverflow.co/2025/technology)
- "Dev IDEs": Visual Studio Code 75.9%, Visual Studio 29%, Notepad++ 27.4%, IntelliJ IDEA 27.1%. — [SO 2025](https://survey.stackoverflow.co/2025/technology)
- "Code documentation and collaboration tools": GitHub 81.1%, Jira 46.4%, GitLab 35.6%, Markdown File 34.8%. — [SO 2025](https://survey.stackoverflow.co/2025/technology)
- "Large language models": OpenAI GPT 81.4%, Claude Sonnet 42.8%, Gemini Flash 35.3%. — [SO 2025](https://survey.stackoverflow.co/2025/technology)

**Stack Overflow Developer Survey 2026, Technology page**
- The 2026 page exists and uses ten usage categories: Languages 84.3%, Development environments 76.5%, Databases 73.3%, Large language models 71.8%, Web technologies 62.7%, Knowledge management 62.0%, Cloud platforms 59.5%, Community platforms 55.8%, Enterprise search 24.6%, Security software 23.1%. — [SO 2026](https://survey.stackoverflow.co/2026/technology)
- The 2026 page reports LLM use by vendor: Anthropic 74.6%, OpenAI 74.3%, Google AI 54.5%, Microsoft 26.4%. — [SO 2026](https://survey.stackoverflow.co/2026/technology)
- Top languages in 2026: JavaScript 62.0%, SQL 58.4%, HTML/CSS 58.2%, Python 58.0%, Bash/Shell 51.3%, TypeScript 43.8%. Top databases: PostgreSQL 57.9%, SQLite 42.1%, MySQL 35.1%, Redis 28.3%. — [SO 2026](https://survey.stackoverflow.co/2026/technology)

### Inferences
- CNCF covers only the "operate" stage and part of "release". It has no category for editors, tests, version control or project management.
- StackShare treats languages and frameworks as tools ("Application & Data"). The tool lists (D, C, SA) do not. A report must state which reading it uses.
- The Stack Overflow survey has no "testing" section and no "CI/CD" section in either year. It measures what developers name, not the full tool chain.
- The 2026 survey added "Knowledge management", "Enterprise search" and "Security software" as categories that the 2025 page did not show under those names.

### Gaps
- `landscape.cncf.io` renders with JavaScript and returned no category text. The CNCF subcategory list comes from two secondary summaries, one dated October 2024. From my own knowledge and not verified: the live landscape also has "Continuous Optimization" and "Feature Flagging" under Observability & Analysis, and separate groups for Serverless, Wasm and CNAI (cloud native AI). Verify these on the live site before they are cited.
- `stackshare.io` returned HTTP 429 on two direct fetches. The four layers come from a search summary of StackShare's own documentation pages. The subcategories below each layer were not retrieved.
- The Stack Overflow 2025 page was cut off after the collaboration-tools table. Later subsections, if any, were not read. The "Admired and Desired" content was not read.
- The 2026 survey page has no separate chart for IDEs, cloud platforms, web frameworks or AI agent tools on the Technology page. A different chapter of the 2026 survey can hold AI agent data. It was not read.

## Which kinds are new since 2023?

### Takeaway
Every curated list now has an AI section, and one list (`awesome-ai-devtools`) splits AI developer tools into about 18 kinds. Agent infrastructure, MCP servers and LLM evaluation are the kinds with no pre-2023 equivalent.

### Cited Findings
- `awesome-ai-devtools` categories with examples. Development Environments > AI-Native IDEs (Cursor, Windsurf, Zed, Replit) and IDE Extensions (GitHub Copilot, Cline, Continue, Tabnine). Terminal > Terminal Agents (Claude Code, Aider, OpenHands, Gemini CLI) and CLI Utilities (TmuxAI, Butterfish). Web-Based Tools > App Builders (Bolt.new, Lovable), UI Generators (v0, Magic Patterns, Uizard), Coding Agents (Factory, Jules), Codebase Intelligence (Unblocked, SeaGOAT, GitDiagram), Database & SQL (Wren AI, TEXT2SQL.AI), Snippet & Utility Tools (CodePal, AutoRegex). Desktop & Mobile Applications (Warp, Pieces). Automated Workflows > PR & Code Review Bots (CodeRabbit, Qodo PR Agent, Greptile) and CI/CD & Testing Automation (Checksum AI, Meticulous.ai, DiffBlue). Agent Infrastructure > Multi-Agent Orchestration (Conductor, Vibe Kanban), Sandboxing & Isolation (brood-box, mirrord), Configuration & Context Management (Context7, ctxlint), Usage Analytics & Cost Tracking (Tokscale, BurnRate). Specialized Tools > Git & Commit Helpers (GitButler) and Documentation Generation (DiagramGPT, DocuWriter.ai). — [jamesmurdza/awesome-ai-devtools](https://github.com/jamesmurdza/awesome-ai-devtools)
- `awesome-mcp-servers` groups MCP servers into 54 indexed categories. The developer-related ones are: Aggregators, Architecture & Design, Browser Automation, Cloud Platforms, Code Execution, Coding Agents, Command Line, Databases, Data Platforms, Developer Tools, File Systems, Knowledge & Memory, Monitoring, OS Automation, Product Management, Search & Data Extraction, Security, Version Control, Workplace & Productivity. The README also has a Frameworks section. — [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)
- `Awesome-LLMOps` categories: Model (Large Language Model, CV Foundation Model, Audio Foundation Model, Robotics Foundation Model). Serving (Large Model Serving: llama.cpp, vllm, Ollama. Frameworks/Servers for Serving: BentoML, Triton Server). Security (Frameworks for LLM security. Observability: Deepchecks, Evidently, Helicone). LLMOps (agenta, Dify, Langfuse). Search (Vector search). Code AI. Training (IDEs and Workspaces, Foundation Model Fine Tuning, Frameworks for Training, Experiment Tracking, Visualization, Model Editing). Data (Data Management, Data Storage, Data Tracking, Feature Engineering, Data/Feature enrichment). Large Scale Deployment (ML Platforms, Workflow, Scheduling, Model Management). Performance (ML Compiler, Profiling). AutoML. Optimizations. Federated ML. — [tensorchord/Awesome-LLMOps](https://github.com/tensorchord/Awesome-LLMOps)
- The general lists each carry an AI section. D has "AI Coding Tools". C has "AI > Agents, LLM Interaction". F has "Generative AI" (Arize AX, Braintrust) and "Code Generation". SH has "Generative Artificial Intelligence (GenAI)". — [devtoolsd/awesome-devtools](https://github.com/devtoolsd/awesome-devtools); [awesome-cli-apps](https://github.com/agarrharr/awesome-cli-apps); [free-for-dev](https://github.com/ripienaar/free-for-dev); [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted)
- The meta-list links sub-lists named ChatGPT, Whisper, Claude Code, Gemini CLI, Copilot Agents, Generative AI, Prompt Injection, Firebase Genkit and Backstage. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- Both recent Stack Overflow surveys have a "Large language models" technology section. In 2026, 71.8% of respondents reported use of large language models. — [SO 2025](https://survey.stackoverflow.co/2025/technology); [SO 2026](https://survey.stackoverflow.co/2026/technology)

### Inferences
- New kinds since 2023, each named by a current list: AI-native IDEs, IDE AI extensions, terminal coding agents, cloud coding agents, AI app builders, AI UI generators, AI pull-request review bots, multi-agent orchestration, agent sandboxes, context and configuration managers for agents, agent usage and cost trackers, MCP servers and MCP frameworks, LLM serving, LLM observability and evaluation, vector search, LLM security and prompt-injection defense.
- "Agent harness" is not a category name in any list read. The nearest names are "Terminal Agents" and "Agent Infrastructure" (AI) and "Coding Agents" (AI, M).
- "LLM eval" is not a category name in any list read. Evaluation tools sit under "Observability" and "LLMOps" in L (Deepchecks, Langfuse) and under "Generative AI" in F (Braintrust, Arize AX).
- "Internal developer platform" is not a category name in any list read. The evidence for the kind is the Backstage sub-list in A and the "Platforms" layer in CN.

### Gaps
- No list states the date on which a category was added. "New since 2023" rests on my own knowledge of release dates (for example, the Model Context Protocol was published in late 2024), not on a fetched source.
- No platform-engineering list (for example the tooling landscape at platformengineering.org) was read. Internal developer platforms and portals have thin coverage here.
- Example servers for the developer categories of `awesome-mcp-servers` were not retrieved. The README is 1.8 MB and the tool read only the index.
- The later sections of `Awesome-LLMOps` (Search, Code AI, Training, Data and after) have verified names and no verified examples.

## What is a defensible single taxonomy that merges these sources, ordered by lifecycle stage?

### Takeaway
A merged taxonomy needs 11 groups and about 95 kinds: a foundation group, nine lifecycle stages, and a cross-stage AI group. The source lists disagree most on where infrastructure, code quality, feature flags and AI review tools belong.

### Cited Findings
- The category names in the "Named by" column of the table below are quoted from the lists cited in the first four sections of these notes. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome); [free-for-dev](https://github.com/ripienaar/free-for-dev); [awesome-cli-apps](https://github.com/agarrharr/awesome-cli-apps); [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted); [awesome-sysadmin](https://github.com/awesome-foss/awesome-sysadmin); [devtoolsd/awesome-devtools](https://github.com/devtoolsd/awesome-devtools); [awesome-ai-devtools](https://github.com/jamesmurdza/awesome-ai-devtools); [Awesome-LLMOps](https://github.com/tensorchord/Awesome-LLMOps); [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)
- Disagreement 1, infrastructure tools. A puts Docker, Kubernetes and Terraform under "Back-End Development". D, C and SS put them under "DevOps". CN splits them across Provisioning, Runtime and Orchestration & Management. — [sindresorhus/awesome](https://github.com/sindresorhus/awesome); [devtoolsd/awesome-devtools](https://github.com/devtoolsd/awesome-devtools); [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape)
- Disagreement 2, databases. CN puts Database under "App Definition & Development". A and SO give Databases a top-level section. SS puts them under "Application & Data". D splits them into "APIs & Backends" and "Database Migrations & DevOps". — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape); [SO 2026](https://survey.stackoverflow.co/2026/technology); [devtoolsd/awesome-devtools](https://github.com/devtoolsd/awesome-devtools)
- Disagreement 3, CI/CD. CN puts it under "App Definition & Development". SS puts it under "DevOps". SH puts it under "Software Development". A puts it under "Miscellaneous" and puts GitHub Actions under "Development Environment". — [Aqua Security summary](https://www.aquasec.com/cloud-native-academy/cloud-native-applications/cloud-native-landscape); [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted); [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- Disagreement 4, code quality. D merges it with testing ("Testing & Quality"). F separates "Code Quality" from "Testing" and files the coverage service codecov.io under Code Quality. A files "Static Analysis & Code Quality" under Computer Science and files ESLint under Programming Languages. — [devtoolsd/awesome-devtools](https://github.com/devtoolsd/awesome-devtools); [free-for-dev](https://github.com/ripienaar/free-for-dev); [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- Disagreement 5, version control and collaboration. SO25 files GitHub, Jira and GitLab together under "Code documentation and collaboration tools". F separates "Source Code Repos", "Issue Tracking and Project Management" and "Tools for Teams and Collaboration". A files Git and GitHub under "Development Environment". — [SO 2025](https://survey.stackoverflow.co/2025/technology); [free-for-dev](https://github.com/ripienaar/free-for-dev); [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- Disagreement 6, package managers. SO25 files npm and Pip under "Cloud development". A files npm under "Programming Languages". C gives "Npm" its own subsection under Development. — [SO 2025](https://survey.stackoverflow.co/2025/technology); [sindresorhus/awesome](https://github.com/sindresorhus/awesome); [awesome-cli-apps](https://github.com/agarrharr/awesome-cli-apps)
- Disagreement 7, feature flags and chaos engineering. F and SH treat feature toggles as a software-development kind. CN treats Chaos Engineering as Observability & Analysis, while A lists load-test tools under Testing. — [free-for-dev](https://github.com/ripienaar/free-for-dev); [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted); [blog summary](https://seifrajhi.github.io/blog/cloud-native-landscape)
- Disagreement 8, AI tools. D keeps one flat "AI Coding Tools" category. AI splits by surface (IDE, terminal, web, desktop). L splits by the ML lifecycle (model, serving, training, data). A scatters AI lists across Computer Science, Security, Testing and Miscellaneous. — [devtoolsd/awesome-devtools](https://github.com/devtoolsd/awesome-devtools); [awesome-ai-devtools](https://github.com/jamesmurdza/awesome-ai-devtools); [Awesome-LLMOps](https://github.com/tensorchord/Awesome-LLMOps); [sindresorhus/awesome](https://github.com/sindresorhus/awesome)
- Disagreement 9, languages and frameworks as tools. SS and SO count languages, frameworks and libraries as tool categories. D, C, SA and F do not list them. — [StackShare browsing guide](https://stackshare.io/docs/tools/browsing); [SO 2026](https://survey.stackoverflow.co/2026/technology)

### Inferences

The table below is my synthesis. Each kind appears once. The "Named by" column gives the source key and the category name that the source uses. An example with "(k)" comes from my own knowledge and not from a fetched list. All other examples appear in a fetched list.

**0. Foundation (what the code is made of)**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Programming languages and runtimes | The language and the engine that runs it. | JavaScript, TypeScript, Python, Node.js, Deno | A Programming Languages, Platforms. SO Languages. SS Application & Data |
| Web and application frameworks | Libraries that give an app its structure. | React, Vue.js, Next.js, Rails, FastAPI | A Front-End, Back-End. SO Web frameworks |
| Package managers | Tools that install and version dependencies. | npm, Pip, Composer | A (npm). C Npm. SO25 Cloud development |
| Databases | Systems that store and query data. | PostgreSQL, MySQL, SQLite, MongoDB, Redis | A Databases. SO Databases. CN Database |
| Content management systems | Systems that store and serve editable content. | Drupal, Directus, Payload, Contentful, Sanity.io | A CMS. F CMS. SH CMS |

**1. Plan**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Issue tracking and project management | Tools that record and order the work. | Jira, Linear, GitHub Issues (k) | F Issue Tracking and Project Management. SH Project Management, Ticketing. SO25 collaboration tools |
| Diagramming and architecture | Tools that draw systems and flows. | Diagrams.net, Mermaid | SA Diagramming. M Architecture & Design |
| Design and UI tools | Tools that design screens and components. | Figma, Penpot, Storybook | D Design & UI Tools. F Design and UI. A Design systems |
| Product management | Tools that track roadmaps and product decisions. | Productboard (k) | M Product Management. A Learn > Product Management |

**2. Write (the inner loop)**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Editors and IDEs | Programs in which the developer edits code. | Visual Studio Code, IntelliJ IDEA, Neovim, Vim | A Editors. D IDEs & Code Editors. F IDE and Code Editing. SO25 Dev IDEs. SA Editors. C Text Editors |
| Terminals and shells | The command line and its configuration. | WezTerm, Hyper, Fish, Warp | A Development Environment (Shell, Dotfiles, ZSH Plugins). D CLIs & Terminal Tools |
| CLI utilities | Small command-line programs for files, text and data. | tldr, HTTPie, jq (k), ripgrep (k) | C (Data Manipulation, Files and Directories, Utilities). A Command-Line Apps |
| Development environments | Tools that create a repeatable local or cloud workspace. | Vagrant, Nix, Gitpod | A Dev Env, Vagrant, Nix. DX Products |
| Scaffolds and code generators | Tools that create a project or code from a template. | yo, cookiecutter, boilr | C Boilerplate. A Boilerplate Projects. F Code Generation |
| Low-code platforms | Tools that build an app with little hand-written code. | appsmith, BudiBase | F Low-code Platform. SH Low Code. A Low Code |
| Browser developer tools and extensions | In-browser tools that inspect and debug a page. | Chrome DevTools, React Developer Tools, Redux DevTools | A Chrome DevTools, Browser Extensions. D Browser Extensions |
| Local servers and tunnels | Tools that serve a local app or expose it to the internet. | serve, ngrok, localtunnel | C HTTP Server, Public localhost. F Tunneling |
| API clients and API management | Tools that call, design, document or gate an API. | Postman, HTTPie, curlie, Hasura | C HTTP Client. SH API Management. D APIs & Backends. A REST, GraphQL |
| Database clients and ORMs | Tools that query a database or map it to code. | pgcli, mycli, usql, Prisma, SQLAlchemy | C Database. SH Database Management. A Database Tools, Prisma |
| Code search and codebase intelligence | Tools that find and explain code across repositories. | libraries.io, SeaGOAT, Unblocked | F Code Search and Browsing. AI Codebase Intelligence |
| Documentation tools | Tools that write, generate and host docs. | Docusaurus, GitBook, Read the Docs | D Docs & Knowledge. A Read the Docs, Readme, Markdown. AI Documentation Generation |
| Localization tools | Tools that manage translated strings. | crowdin.com | F Translation Management. SH Localization |
| Front-end build tools | Tools that transform and bundle browser code. | Browserify, PostCSS, Sass, Gulp | A Front-End Development (ES6 Tools, PostCSS, Browserify), Gulp |

**3. Build**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Build systems and build automation | Tools that compile, bundle and cache build steps. | Bazel, Apache Ant, CMake, EasyBuild | SA Automation, Build and software organization tools. F Package Build System. A CMake |
| Artifact and package repositories | Stores for built packages. | Gemfury, jitpack.io, repsy.io | F Artifact Repos |
| Container image build and registry | Tools that build and store container images. | Docker, Harbor, Helm | CN Application Definition & Image Build, Container Registry. F Docker Related |
| Packaging | Tools that make installable operating-system packages. | fpm, aptly | SA Packaging |

**4. Test**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Unit and integration test frameworks | Libraries that run automated tests on code. | Jest, AVA, bats-core, shellspec | D Testing & Quality. A Testing, AVA. C Testing |
| End-to-end and browser automation | Tools that drive a real browser or device. | Playwright, Selenium, Cypress, Appium | A Testing. D Testing & Quality. M Browser Automation |
| Visual regression testing | Tools that compare screenshots between versions. | Argos | A Visual Regression Testing. F Testing |
| Load and performance testing | Tools that measure behavior under traffic. | k6, JMeter, Gatling, loadtest | A Testing |
| Web performance tools | Tools that measure page speed. | Lighthouse (k) | A Web Performance Optimization, PageSpeed Metrics |
| Fuzzing | Tools that feed random input to find defects. | AFL (k) | A Security > Fuzzing |
| Chaos engineering | Tools that inject faults into a live system. | Chaos Mesh (k) | CN Chaos Engineering |
| Synthetic and hosted test services | Hosted services that run tests or device farms. | Checkly, Appetize | F Testing. SH Testing |

**5. Review (version control and quality)**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Version control systems | Tools that record the history of the code. | Git, Mercurial | SA Version control. C Version Control. M Version Control |
| Source code hosting | Services that host repositories and pull requests. | GitHub, GitLab, Bitbucket, Codeberg | F Source Code Repos. SO25 collaboration tools. A GitHub |
| Git add-ons and hooks | Tools that extend Git or run checks on commit. | GitButler, Husky (k) | A Git Add-ons, Git Hooks. AI Git & Commit Helpers |
| Code review | Tools that support human review of a change. | Gerrit (k) | SA Code Review (pointer only) |
| Linters, formatters and static analysis | Tools that check code without a run. | ESLint, codacy.com, CodeFactor | F Code Quality. A ESLint, Static Analysis & Code Quality. athivvat Code Analysis |
| Code coverage | Tools that report which lines the tests run. | codecov.io | F Code Quality |

**6. Release**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| CI/CD | Services that build, test and deploy on each change. | Jenkins, CircleCI, Buildkite, GitHub Actions, Argo CD, Tekton | F CI and CD. SA CI & CD. SH Continuous Integration & Deployment. CN CI/CD. A CI/CD, GitHub Actions |
| Release and versioning tools | Tools that tag, version and publish a release. | release-it, np, clog | C Release |
| Deployment automation | Tools that push code to servers. | Capistrano, Fabric | SA Deployment Automation. el1fe Deployment |
| Feature flags | Services that turn a feature on or off at run time. | ConfigCat, Unleash (k) | F Feature Toggles Management Platforms. SH Feature Toggle |
| Database migration tools | Tools that version and apply schema changes. | Liquibase, Flyway, Bytebase | D Database Migrations & DevOps |
| Mobile app distribution | Services that send test builds to devices. | Diawi | F Mobile App Distribution and Feedback |

**7. Operate (run and observe)**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Cloud platforms (IaaS) | Providers of raw compute, storage and network. | AWS, Google Cloud Platform, Microsoft Azure, DigitalOcean | F Major Cloud Providers, IaaS. D Cloud Platforms. SO Cloud platforms |
| PaaS and web hosting | Services that run an app from its source or build. | Vercel, Netlify, Heroku, Dokku, Railway | F PaaS, Web Hosting. SA PaaS. CN PaaS/Container Service. D Cloud Platforms |
| Backend as a service | Hosted database, auth and storage behind one API. | Firebase, Supabase, PocketBase, appwrite | F BaaS. D APIs & Backends. A Databases (Supabase) |
| Serverless and FaaS | Platforms that run single functions on demand. | Serverless Framework, OpenFaaS (k) | SH FaaS & Serverless. A Serverless Framework. CN Serverless |
| Containers and runtimes | Tools that package and run isolated processes. | Docker, Podman, containerd | SA Software Containers. CN Container Runtime. C Docker |
| Orchestration | Systems that schedule containers across machines. | Kubernetes, k9s | CN Scheduling & Orchestration. A Kubernetes. C Devops |
| Infrastructure as code and configuration management | Tools that define infrastructure in files. | Terraform, OpenTofu, Pulumi, Ansible, Salt | F Cloud management solutions. SA Configuration Management. CN Automation & Configuration. A Terraform, Ansible |
| Service networking | Proxies, gateways, meshes and service discovery. | nginx, Consul, etcd, CoreDNS, Linkerd, gRPC | CN Service Proxy, API Gateway, Service Mesh, Coordination & Service Discovery, Remote Procedure Call. SA Service Discovery. SH Proxy, Web Servers |
| DNS, domains and CDN | Services that name and cache a site. | Bind, DNSControl, CacheFly, cdnjs.com, Cloudflare | F DNS, Domain, CDN and Protection. SA DNS |
| Messaging and streaming | Queues and event streams between services. | NATS, ActiveMQ, NSQ, Ably, cloudamqp.com | F Messaging and Streaming. SA Queuing. CN Streaming & Messaging |
| Storage and managed data services | Hosted storage, object stores and data services. | Neon, Ceph, GlusterFS | F Storage and Media Processing, Managed Data Services. SA Distributed Filesystems. CN Cloud Native Storage |
| Search services | Hosted or embedded text search. | algolia.com, bonsai.io, Elasticsearch | F Search. SH Search Engines |
| Virtualization | Tools that run virtual machines. | QEMU, Proxmox VE | SA Virtualization |
| Internal developer platforms and portals | A catalog and self-service layer over a company's tools. | Backstage | A Platforms > Backstage. CN Platforms |
| Monitoring and metrics | Tools that collect and chart system metrics and uptime. | Prometheus, Grafana, Nagios, Uptime Kuma | F Monitoring. SA Monitoring & Status Pages, Metrics. CN Monitoring. M Monitoring |
| Log management | Tools that collect and search logs. | Fluentd, rsyslog, logflare.app, Splunk | F Log Management. SA Log Management. CN Logging |
| Tracing and profiling | Tools that follow a request or measure code at run time. | Jaeger (k), DTrace | CN Tracing. A DTrace. L Profiling |
| Error and crash tracking | Services that capture exceptions from a live app. | Sentry, bugsnag.com, Bugsink | F Crash and Exception Handling |
| Product analytics and session recording | Tools that measure what users do. | Plausible, umami | F Analytics, Visitor Session Recording. D Analytics Tools. SH Analytics |
| Incident response and ChatOps | Tools that alert the team and run operations from chat. | Errbot, PagerDuty (k) | SA ChatOps. A ChatOps, Site Reliability Engineering, Incident Response |
| Network troubleshooting | Tools that inspect network traffic and routes. | Wireshark, mtr, Scapy | SA Troubleshooting. A Networking. C Network Utilities |
| Backup | Tools that copy data for recovery. | Restic, BorgBackup | SA Backups. C Backup. SH Backup |

**8. Secure**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Application security testing | Scanners for code, dependencies and running apps. | aikido.dev, Snyk (k) | A Application Security, DevSecOps, Web Security. F Security and PKI. CN Security & Compliance. SO26 Security software |
| Secrets and key management | Stores for credentials and keys. | HashiCorp Vault | CN Key Management |
| Identity, authentication and authorization | Services that sign users in and check permissions. | KeyCloak, Authelia, Aserto, asgardeo.io, Auth0 (k) | F Authentication, Authorization, and User Management. SA Identity Management. SH Federated Identity & Authentication. A OpenID Connect, IAM |
| PKI and certificates | Tools that issue and manage certificates. | easy-rsa, Let's Encrypt (k) | F Security and PKI. SA Identity Management - Tools |
| Password managers | Stores for personal and team passwords. | Bitwarden (k) | SH Password Managers |
| Privacy and compliance management | Tools that manage consent and data rules. | (no verified example) | F Privacy Management. A GDPR |
| Remote access and VPN | Tools that reach private machines. | WireGuard, OpenVPN, Remmina | SA VPN, Remote Desktop Clients. F Remote Desktop Tools. A SSH |
| LLM and prompt security | Defenses for apps that call a language model. | Plexiglass | A Prompt Injection. L Frameworks for LLM security |

**9. Collaborate**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Team chat and whiteboards | Tools in which the team talks and sketches. | Discord, Miro, Slack (k) | F Tools for Teams and Collaboration. SS Business Tools. M Communication |
| Knowledge management and wikis | Shared notes, wikis and internal search. | Notion, Confluence (k) | D Docs & Knowledge. SH Knowledge Management Tools, Wikis. SO26 Knowledge management, Enterprise search |
| Community platforms | Public places where developers ask and answer. | Stack Overflow, GitHub (public), Reddit | SO Community platforms |
| Snippets and pastebins | Tools that share small pieces of code. | Pinned Gists, PrivateBin (k) | A Pinned Gists. SH Pastebins |
| Terminal and screen sharing | Tools that share a live session. | tmate (k) | C Terminal Sharing Utilities |
| Productivity launchers and time tracking | Personal tools that speed up daily work. | Raycast, Alfred | D Productivity & Misc. C Productivity. SH Time Tracking |

**10. AI (cuts across all stages)**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Large language models | The models that the other AI tools call. | OpenAI GPT, Claude Sonnet, Gemini Flash | SO Large language models. L Model |
| AI-native IDEs | Editors built around a model. | Cursor, Windsurf, Zed | AI AI-Native IDEs. D AI Coding Tools |
| IDE AI extensions | Model-backed plugins for an existing editor. | GitHub Copilot, Cline, Continue, Tabnine | AI IDE Extensions |
| Terminal coding agents | Agents that read, edit and run code from a shell. | Claude Code, Aider, OpenHands, Gemini CLI | AI Terminal Agents. C AI > Agents. A Claude Code, Gemini CLI |
| Cloud coding agents | Agents that take a task and return a pull request. | Factory, Jules, Copilot Agents | AI Coding Agents. A Copilot Agents. M Coding Agents |
| AI app builders and UI generators | Tools that produce an app or a screen from a prompt. | Bolt.new, Lovable, v0, Uizard | AI App Builders, UI Generators |
| AI pull-request review bots | Bots that comment on a diff. | CodeRabbit, Qodo PR Agent, Greptile | AI PR & Code Review Bots. A Testing > CodeRabbit |
| AI test and CI automation | Tools that write or maintain tests with a model. | Checksum AI, Meticulous.ai, DiffBlue | AI CI/CD & Testing Automation |
| Agent orchestration | Tools that run and coordinate several agents. | Conductor, Vibe Kanban | AI Multi-Agent Orchestration |
| Agent sandboxes | Isolated places in which an agent runs code. | brood-box, mirrord | AI Sandboxing & Isolation. M Code Execution |
| Agent context and configuration | Tools that manage rules, memory and docs for agents. | Context7, ctxlint | AI Configuration & Context Management. M Knowledge & Memory |
| Agent usage and cost tracking | Tools that measure token use and spend. | Tokscale, BurnRate | AI Usage Analytics & Cost Tracking |
| MCP servers and frameworks | Connectors that give an agent access to a tool or data source. | (no verified example) | M all categories, Frameworks, Aggregators |
| LLM application platforms (LLMOps) | Platforms that manage prompts, versions and deployments. | agenta, Dify, Langfuse | L LLMOps |
| LLM observability and evaluation | Tools that trace, score and compare model output. | Helicone, Deepchecks, Evidently, Braintrust, Arize AX | L Observability. F Generative AI |
| Model serving | Servers that run a model behind an API. | llama.cpp, vllm, Ollama, BentoML | L Serving |
| Vector search | Indexes that find text by meaning. | Qdrant (k) | L Search > Vector search |
| ML training and data tools | Tools for fine-tuning, experiment tracking and data management. | (no verified example) | L Training, Data, Large Scale Deployment, AutoML |

**11. Third-party services that an app calls (not tools in the strict sense)**

| Kind | Definition | Examples | Named by |
|---|---|---|---|
| Email, SMS and messaging APIs | Services that send mail and text messages. | AhaSend, courier.com | F Email, International Mobile Number Verification |
| Payment and billing APIs | Services that take payments. | Stripe | F Payment and Billing Integration. DX Products |
| Forms, comments, fonts, maps and screenshot APIs | Small hosted features that a site embeds. | FabForm, Bunny (fonts) | F Forms, Commenting Platforms, Font, Data Visualization on Maps, Screenshot APIs |
| Data, ML and general APIs | Hosted data sets and utility APIs. | Abstract API, Apify | F APIs, Data and ML |

- The lifecycle order is my choice. No source list uses it. CN says that its layers follow the phases of the cloud-native life cycle, and that is the nearest precedent.
- Group 0 is in the taxonomy because SS and SO count languages, frameworks and databases as tools. A strict reading of "developer tool" drops group 0 and group 11.
- For the question "which kinds apply to a given codebase", groups 1 to 10 are the useful set. Each kind is a yes or no question against the repository.

### Gaps
- Examples with "(k)" are from my own knowledge. The report writer must treat them as uncited.
- Three kinds have no verified example: privacy and compliance management, MCP servers, and ML training and data tools.
- The kinds "debuggers" and "profilers for application code" do not appear as a category name in any list read. A mentions DTrace and Chrome DevTools only. A taxonomy from own knowledge would add "debuggers" as a kind.
- The kinds "type checkers", "bundlers" and "dependency update bots" also have no category of their own in the lists read. They hide inside "Programming Languages" (A Typing), "Front-End Development" (A ES6 Tools, Browserify) and "Npm" (C npm-check-updates).
- "Mutation testing", "contract testing" and "API mocking" were not seen as category names. The sub-list that A links as "Testing" was not opened, and it can name them.
