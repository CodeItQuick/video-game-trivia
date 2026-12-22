# The new learning objectives of QUIZ-1277

Written on 2026-12-22. Rule QQ002 found 35 questions with two numeric answers that can both be true.
Each question asked for one number of a study. The first drafts kept that task and only separated the
numbers. The blind review rejected all 35, because a person cannot reason to the number of an unknown
study, and 33 reviewers still chose the key.

So most questions now give the finding in the setup, and each one asks what a person predicts, does or
concludes with it.
The position, the tier, the topic tags and the first claim are the same. The objective changed in all
35, and the ticket asked for the same objective. Four questions name a second claim that supports the
key. The `Questions` column of the ledger does not name them, because a question keys one claim there.

Each question passed four reviews by fresh agents: blind, evidence scope, explanation and objective.
19 of the 35 needed a third draft, because the cited claim did not support the key or the wording of
the second draft. For 30 of the 35, a reviewer says that a careful person
can answer without knowledge of the subject, so they are probably easy for their tier. The player data of E100 can measure that.

| Question | Old objective | New objective | Type |
|---|---|---|---|
| `agent-specs/staff#2` | Estimate how many expert critiques the best agent finds | Distinguish the share of reported flaws that are real from the share of flaws that an agent finds, when an agent review is proposed in place of an expert review | `evidence-interpretation` |
| `agentic-coding/staff#49` | Choose the tasks to delegate by their human time | Predict that an agent that completes most short tasks fails on most tasks that take a skilled person many hours | `prediction` |
| `ai-code-review/mid#84` | Estimate how often an AI commit introduces an issue | Recognize that the rate of static-analysis issues in AI-authored commits needs a baseline before it supports a comparison | `evidence-interpretation` |
| `ai-code-review/senior#81` | Estimate how often an agent pull request has a conflict | Recognize that a rate of textual merge conflicts does not show how often the other merges give working code | `evidence-interpretation` |
| `ai-security/junior#25` | Estimate how many hub apps leak credentials | Estimate which security problem is the most frequent and which is the rarest in public AI apps on model hubs | `research-calibration` |
| `ai-security/junior#77` | Estimate how many hub apps hold a backdoor | Interpret a scan of public hub apps to judge if publication on a hub shows that an app is safe | `evidence-interpretation` |
| `ai-security/mid#97` | Estimate how many hub apps have a code-execution flaw | Identify the missing comparison rate before a scan of hub apps supports a claim that they are less safe than your own apps | `evidence-interpretation` |
| `ai-security/senior#83` | Estimate how long a public jailbreak prompt stays available | Choose a test on your own bot to decide if older public jailbreak prompts stay in the test set | `practical-application` |
| `ai-workflow/junior#34` | Estimate the usual length of a shared conversation | Choose data that shows the usual length of a chat with an AI assistant, when the known data is only what developers chose to share | `evidence-interpretation` |
| `api-design/principal-api-architect#68` | Estimate how much a naive HTTP/2 prioritization slows the visual load | Choose a test that separates the file order of one browser from the other causes of slow visual loading over HTTP/2 | `practical-application` |
| `concurrency/principal-systems-engineer#15` | Estimate the share of bugs that transactional memory does not fix | Recognize a concurrency bug that transactional memory does not fix, because its critical section does I/O | `conceptual-understanding` |
| `concurrency/systems-engineer#33` | Estimate how many unknown interrupt deadlocks a search of the kernel finds | Judge the security impact of an interrupt deadlock that a local user can trigger | `prediction` |
| `customer-discovery/staff#73` | Estimate how much empirical data exists on causes of requirements change | Decide what a small set of published studies can give a forecast model of requirements change | `evidence-interpretation` |
| `databases/principal-data-engineer#82` | Estimate the memory that tuning saves | Recognize that a memory saving across a fleet, from separate tuning, does not give a safe cut for each instance | `evidence-interpretation` |
| `frontend/frontend-developer#17` | Estimate how much latency varies | Choose a page design that stays correct when the latency of real users varies | `practical-application` |
| `frontend/principal-frontend#96` | Estimate the queueing delay | Choose a change that removes the queueing delay that an upload adds to other requests | `practical-application` |
| `frontend/senior-frontend#71` | Estimate the share of page-load work of ads | Choose the change to third-party ads that removes the most browser work | `practical-application` |
| `frontend/ui-developer#94` | Estimate the size of the website sample | Predict how slowly websites move to a new release of a client-side library | `prediction` |
| `llm-evaluation/junior#24` | Estimate the share of poor votes that moves a leaderboard | Decide how far a small rank difference on a vote leaderboard supports the choice of a model | `practical-application` |
| `llm-evaluation/mid#42` | Estimate how far label noise moves an estimate | Choose the labels to check when label noise can explain a small lead of one model | `practical-application` |
| `llm-evaluation/senior#58` | Estimate how top models score on a contamination-limited benchmark | Choose a comparison that separates memorization from difficulty when a model scores lower on a benchmark of recent text | `evidence-interpretation` |
| `llm-evaluation/senior#97` | Estimate the rate of label errors | Interpret a test score that is higher than the share of correct labels in the test set | `evidence-interpretation` |
| `pilot-delivery/staff#24` | Estimate how often teams leave quality requirements undocumented | Decide how to handle a quality requirement that a handover document does not mention | `practical-application` |
| `pilot-delivery/staff#65` | Locate the part of the readiness scale where technology stalls | Predict that a project stalls after a validated prototype for organizational causes more than for technical ones | `prediction` |
| `security/ciso#51` | Estimate knowledge gaps after training | Choose a measurement that shows if employees learned the content of an awareness course that they completed | `practical-application` |
| `security/penetration-tester#30` | Choose a minimum password length | Judge if the evidence for length-based password policies supports a policy that removes character rules and keeps a short minimum | `evidence-interpretation` |
| `security/penetration-tester#87` | Estimate the remaining susceptibility | Predict how the removal of an email filter changes the number of successful phishing messages when training leaves a remaining susceptibility | `prediction` |
| `security/security-analyst#33` | Estimate the remaining susceptibility | Interpret a click rate after awareness training against the susceptibility that commonly remains | `evidence-interpretation` |
| `solution-scoping/staff#75` | Estimate the performance gain of startups with A/B tests | Identify the fact about a startup that decides if the reported gain of A/B testing can apply to it | `evidence-interpretation` |
| `systems-integration/senior#7` | Estimate the measured availability of public cloud services | Base an availability promise on the measured availability of all the cloud services that an integration needs together | `practical-application` |
| `vibe-coding/senior#75` | Estimate how many semantic violations a syntax checker misses | Choose a test that finds the accessibility faults of generated interfaces that a syntax checker cannot see | `practical-application` |
| `vibe-coding/staff#1` | Estimate how often a model builds a correct app the first time | Interpret a first-try success rate for whole apps by what it leaves out about the apps that are not fully correct | `evidence-interpretation` |
| `vibe-coding/staff#15` | Estimate how far a function score carries over | Choose a trial of whole applications when the known scores are for single functions | `practical-application` |
| `vibe-coding/staff#24` | Estimate the share of waiting time | Predict how much a faster model shortens a vibe coding session from the share of time that builders wait | `prediction` |
| `vibe-coding/staff#5` | Estimate the engineering quality of builder apps | Choose a test that looks behind the polished interface of an app from an AI app builder | `practical-application` |
