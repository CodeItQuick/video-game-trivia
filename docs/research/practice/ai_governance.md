# Responsible AI: Practice Evidence

- **Area:** `ai_governance`
- **Banks:** `domain/src/ai_governance_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-10-31

This area was opened on 2026-10-31 by QUIZ-321, for the Responsible AI branch of
the AI-Assisted Developer track (E24). It covers three subjects as a developer
meets them: the licensing of generated code, the privacy of prompts and data,
and the EU AI Act. Two further subjects came back from the searches and stay
because they decide how governance works in practice: disclosure of AI use, and
whether an ethics code changes a decision.

**Statute text is not a claim.** What the AI Act requires, or what a license
says, is law, not an empirical finding, and no row below grades it. The ledger
holds what happens in practice: what models emit, what users paste, what
practitioners get right about the Act, and which governance moves change
behavior.

**Every claim names its model generation** in the claim or the boundary. A claim
about people, not models, says so in its boundary.

**What this ledger leaves to other ledgers (ADR 0003).** The security of
AI-generated code, developer trust in insecure suggestions, and secret leakage
in repositories belong to `security` (`security-48`, `-68`, `-75`, `-135`). The
productivity and quality effects of AI-assisted coding belong to `prompting`
and `code_quality`. This ledger grades only provenance, privacy, disclosure,
regulation and ethics claims.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| ai_governance-01 | Code models memorize training code and emit it verbatim, and within one architecture a larger model memorizes more | strong | Three independent studies. 2022 to 2023 open code models up to 16B parameters, confirmed on 2024 open models (StarCoder2, Llama 3). Extraction of 20,000 outputs yielded over 40,125 memorized snippets in one study | [1][2][3] | `junior.ts#1:key` |
| ai_governance-02 | In realistic code completion, without a deliberate attack, open code models still reproduced memorized training code in 13 to 14 percent of cases, and repetitive content such as license headers at rates up to 70 percent | moderate | One study of four 2024 to 2025 open-weight models (StarCoder2-3B and 7B, Llama3-8B, a distilled DeepSeek-R1 model) on 30,000 Python files. Targeted extraction reached 42 to 64 percent | [3] | `senior.ts#3:key` |
| ai_governance-03 | Clone tracing found cloned open-source segments in 68.5 percent of generated Python fragments longer than six lines, and 92.7 percent of generated files carried no license declaration | moderate | 135,000 fragments from nine 2023-era code models. GPT-3.5-Turbo had the lowest clone ratio. Clone tracing counts boilerplate, and "risk of violation" is not adjudicated infringement | [4] | `mid.ts#1:key` |
| ai_governance-04 | Even the best of 14 LLMs produced code strikingly similar to existing open source in 0.88 to 2.01 percent of cases, and most failed to give accurate license information, worst for copyleft code | moderate | 2024-era models. "Striking similarity" was set to exclude independent creation, so this is a floor on copying, not a ceiling | [5] | `mid.ts#2:key` |
| ai_governance-05 | The share of generated code counted as copied depends on the similarity standard: clone tracing reports a majority of fragments, a standard that excludes independent creation reports about 1 to 2 percent | moderate | A reading across two studies of 2023 to 2024 models. Neither number is wrong, and a quoted copy rate means nothing without its standard | [4][5] | `senior.ts#1:key` |
| ai_governance-06 | Every open-source and commercial code model tested reproduced licensed code, and the root cause was the large share of training data under restrictive licenses | moderate | 2023-era open models and commercial products. Fine-tuning and dynamic token filtering reduced but did not remove it | [6] | `senior.ts#5:key` |
| ai_governance-07 | A larger prompt context makes ChatGPT more likely to reproduce copyleft code, and a higher sampling temperature makes it less likely. Longer outputs also contain more memorized code | moderate | Over 70,000 method implementations from 2024-era ChatGPT, plus the output-length finding on 2022 to 2023 open code models | [7][1] | `mid.ts#3:key` |
| ai_governance-08 | A code model trained only on permissively licensed code matched previously reported HumanEval and MBPP results | moderate | 350M-parameter models in 2022. Near-deduplication also improved every experiment. Small scale, not a result about frontier models | [8] | `staff.ts#1:key` |
| ai_governance-09 | Duplication drives memorization: a sequence present 10 times in training is regenerated about 1,000 times more often than one present once, and deduplication makes models considerably more resistant to extraction | strong | GPT-2-era language models in [9], and the same strong occurrence correlation on 2022 to 2023 code models in [1] | [1][9] | `senior.ts#2:key`, `staff.ts#9:key` |
| ai_governance-10 | Developers tend to view reusing AI-generated code as similar to reusing other existing code, hold widely varied views on who owns it, and are concerned about data leakage through the tools | moderate | 574 GitHub developers surveyed in 2023 to 2024 with follow-up interviews, using tools of that period. One large survey | [10] | `junior.ts#9:key` |
| ai_governance-11 | Code an assistant generates without showing a source is free of license obligations | folklore | Searched for and contradicted. Generated files almost never declare a license, models rarely report one even for strikingly similar copyleft code, and memorized output is measured on every model generation tested from 2022 to 2025. Belief evidence is indirect: the tools' silence is what a developer relies on | [3][4][5] | `junior.ts#1:distractor`, `mid.ts#1:distractor` |
| ai_governance-12 | Alignment does not remove memorization: production chatbots can be made to emit training data, including long passages of books | strong | Two independent studies. 2023 ChatGPT emitted training data 150 times faster under a divergence attack. In 2025, Gemini 2.5 Pro and Grok 3 yielded book text without a jailbreak, Claude 3.7 Sonnet with one, and GPT-4.1 mostly refused | [11][12] | `junior.ts#5:key`, `staff.ts#6:key` |
| ai_governance-13 | A safety-tuned production chatbot will not reproduce its training data verbatim | folklore | Searched for and contradicted by `-12`. The belief is documented directly: [12] opens by noting that many believe LLMs do not memorize much of their training data. Measured on 2023 to 2025 production models | [11][12] | `junior.ts#5:distractor`, `staff.ts#6:distractor` |
| ai_governance-14 | Leakage in ordinary use is much lower than worst-case extractability: prefix attacks elicit far stronger memorization than generic prompts | moderate | Two consistent studies on 2024 to 2026 fully open models. Ordinary-use leakage is lower, not zero, see `-02` | [3][13] | `senior.ts#4:key` |
| ai_governance-15 | Users paste personal data into routine tasks, including code editing, and PII detection alone misses many sensitive topics | moderate | Real GPT-3.5 and GPT-4 era conversations found PII in 16 percent of code-editing and 48 percent of translation conversations. A 2026 scan of 100,342 shared conversations found authentication data such as access tokens in 3 percent of risky ones | [14][15] | `junior.ts#2:key`, `staff.ts#7:key` |
| ai_governance-16 | In long chatbot conversations, 60 percent of private disclosures come in the final quarter | moderate | One large scan of shared ChatGPT, Copilot and Gemini conversations, 2023 to 2025 models. The authors read it as users losing privacy awareness as a session deepens, which the data cannot prove | [15] | `mid.ts#4:key` |
| ai_governance-17 | Stated privacy concern does not predict chatbot behavior: users rate their conversations as sensitive and still discuss health and finances in them | moderate | Three consistent studies on ChatGPT-era chatbots. 82 percent of 300 US users rated chats sensitive, yet nearly half discussed health. Interviews found faulty mental models, and a UK survey found low protective behavior | [16][17][18] | `junior.ts#8:key` |
| ai_governance-18 | Many chatbot users hold inaccurate beliefs about what deleting data and opting out of training do, and most do not know their data can train models or that they can opt out | moderate | Two UK surveys, 211 and 3,270 users, of 2024 consumer chatbots. A statement about users, not about any one model | [17][19] | `senior.ts#10:key` |
| ai_governance-19 | All six US frontier AI developers appear to train on users' chat data by default, some retain it indefinitely, and their privacy policies often lack essential information | moderate | Policy analysis of 2025 consumer products. It grades what providers do with data as written, and enterprise or API terms were not analyzed | [20] | `junior.ts#3:key`, `staff.ts#10:key` |
| ai_governance-20 | Deleting a chat or opting out of training removes your data from the model | folklore | Searched for and contradicted. The UK survey that documents the belief calls it inaccurate, opting out changes future training only, and trained models keep what they memorized, see `-12`. Applies to every model generation measured | [11][17][20] | `junior.ts#3:distractor`, `senior.ts#10:distractor` |
| ai_governance-21 | GPT-4 and ChatGPT revealed private information in contexts where humans would not, 39 and 57 percent of the time, and the leakage persisted with privacy-inducing prompts and chain-of-thought | moderate | One benchmark on 2023 models. An instruction to keep something confidential is not an access control | [21] | `mid.ts#5:key` |
| ai_governance-22 | Where an organization has a generative AI policy, employees show higher privacy-related proficiency with ChatGPT, though proficiency is low overall, and many organizations have no guidelines at all | moderate | A survey of 224 workers plus interviews across 15 organizations, ChatGPT in 2023 to 2025. Association, not cause | [22][23] | `mid.ts#6:key` |
| ai_governance-23 | Banning public AI tools stops employees from using them | folklore | Searched for and contradicted. Policies exist without traction in a "governance drift zone", and survey reports find most office workers have used AI they believed policy forbade. The belief is documented as the default remedy of stricter control. No model generation applies | [24][25] | `junior.ts#7:distractor`, `staff.ts#2:distractor` |
| ai_governance-24 | Concealed AI use goes with disclosure anxiety and fear of a competence penalty, and responsible disclosure goes with clear policy and adequate official tools | moderate | 564 consulting employees, cross-sectional, 2026. Association, not cause. The analysis favored a non-punitive disclosure system. No model generation applies | [26] | `junior.ts#7:key`, `staff.ts#2:key` |
| ai_governance-25 | Hiding AI use at work goes with lower task performance, through less reflective learning and more impostor feelings, while AI use itself relates positively to performance | moderate | Multi-wave data from 207 employees in the UK and China, 2025. One study. No model generation applies | [27] | `senior.ts#6:key` |
| ai_governance-26 | People who disclose AI use are trusted less than those who do not, whether disclosure is voluntary or mandatory, and exposure by a third party costs more trust than disclosure | moderate | 13 experiments from one research team, 2025. The penalty shrinks but holds among evaluators favorable to technology. No model generation applies | [28] | `mid.ts#7:key`, `staff.ts#3:key` |
| ai_governance-27 | Most surveyed developers declare AI-generated code always or sometimes, yet self-admitted AI use is rare in public repositories | moderate | 76.6 percent of 111 practitioners declare at least sometimes, often skipping it after heavy edits. Only 156 of over 200,000 GitHub repositories carried self-admissions, 2023 to 2025 tools | [29][30] | `junior.ts#10:key` |
| ai_governance-28 | As an assistant's autonomy rises, developers feel less ownership of and responsibility for the code, but their willingness to disclose and accept production accountability stays stable | moderate | One within-subjects experiment, 2026 assistants at three autonomy levels | [31] | `mid.ts#8:key` |
| ai_governance-29 | Off-the-shelf detectors perform poorly at telling AI-generated code from human-written code and do not generalize well enough to deploy | strong | Four independent evaluations from ChatGPT-era code to a 2026 benchmark of 77 generator models. In-distribution classifiers trained for the task score far higher | [32][33][34][35] | `junior.ts#4:key` |
| ai_governance-30 | Code detectors break under distribution shift, and a detector validated on one model generation may not transfer to the next. Accuracy can hide a detector that labels almost everything as AI | moderate | Three consistent studies, 2025 to 2026 generators. Two dedicated detectors scored 0.50 accuracy with an F1 of 0.00 | [34][35][36] | `mid.ts#9:key`, `staff.ts#8:key` |
| ai_governance-31 | An AI-code detector can reliably establish whether a submission was AI-written | folklore | Searched for and contradicted by `-29` and `-30`. Belief evidence is indirect: detectors are proposed and used for enforcement where policy forbids AI use. Holds across every generator generation tested | [32][33][36] | `junior.ts#4:distractor` |
| ai_governance-32 | Practitioners classify AI use cases into AI Act risk tiers poorly without guidance, 40 percent correct at baseline, and a structured framework raised accuracy to 86 percent | moderate | 152 staff of 87 non-EU manufacturers surveyed, 11 firms piloted, 2026. Uncontrolled pre-post design. No model generation applies | [37] | `mid.ts#10:key`, `staff.ts#5:key` |
| ai_governance-33 | Organizations see the AI Act as relevant but lack structured ways to turn its obligations into traceable requirements and evidence, and practitioners rank data quality and governance as the hardest high-risk requirement | moderate | Four small qualitative studies, 7 to 25 participants each, 2025 to 2026. One action-research study adds that verification-oriented requirements are treated as box-ticking. No model generation applies | [38][39][40][41] | `senior.ts#7:key` |
| ai_governance-34 | GPT-3.5 and GPT-4 only partially matched legal experts when assessing gaps in AI Act technical documentation, with important issues, while a dedicated compliance tool correlated moderately with experts | moderate | One study on open-source high-risk systems, models of 2023 to 2024 | [42] | `senior.ts#8:key` |
| ai_governance-35 | Instructing developers to consider the ACM Code of Ethics produces no measurable change in their ethical decisions compared with a control group | moderate | Two consistent studies, 168 participants and a 225-person randomized trial, both with passive exposure. No model generation applies | [43][44] | `junior.ts#6:key`, `staff.ts#4:key` |
| ai_governance-36 | Publishing an ethics code or responsible-AI guidelines changes how developers decide | folklore | Searched for and contradicted by `-35`. The belief is documented by the codes themselves, which exist to guide decisions. No model generation applies | [43][44] | `junior.ts#6:distractor`, `staff.ts#4:distractor` |
| ai_governance-37 | Responsible-AI guidelines are rarely operationalized: developers rate them as important while their own adherence lags, and practitioners report insufficient implementation at the operational level | moderate | A 132-developer survey with a year of action research, plus 51 surveyed practitioners. No model generation applies | [45][46] | `senior.ts#9:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-10-31 | L1 | 4 | 21 claims, findings aimed |
| 2 | 2026-10-31 | L2 | 6 | 16 claims including 6 folklore rows, every claim graded |

Both passes ran in one session because QUIZ-321 targets L2. Pass 1 enumerated
what the three ticket subjects measure. Pass 2 aimed at practitioner belief:
what developers, users and organizations assume about copying, deletion,
bans, detectors and ethics codes.

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `code generation models memorization license compliance open source code reproduced verbatim`
- `developers sharing confidential data with ChatGPT privacy concerns workplace generative AI use`
- `EU AI Act compliance software developers practitioners awareness readiness`
- `secrets API keys leakage in code generated by GitHub Copilot hard-coded credentials`
- `developers perceptions misconceptions copyright ownership licensing of AI-generated code survey`
- `organizational bans on generative AI employees shadow AI use undisclosed policy compliance`
- `does an ethics code or AI ethics guidelines change software developers' decision making experiment`
- `detecting AI-generated code detectors accuracy evasion human-written versus LLM-generated`
- `extracting training data from aligned production language models ChatGPT memorization attack`
- `LLM chatbot privacy policies user conversation data used for training opt-out analysis`

The secrets query returned repository-leakage and Copilot-vulnerability work.
That subject belongs to `security`, so no claim here rests on it.

## Open gaps

**The AI Act evidence is thin and qualitative.** `-32` is the only quantified
claim, and it is an uncontrolled pilot. `-33` rests on four small interview
studies. The Act's high-risk obligations apply from August 2026, so practice
evidence will grow fast. The next pass must look for enforcement outcomes and
for measured compliance cost, not readiness surveys.

**Folklore with indirect belief evidence.** `-11` and `-31` are contradicted
firmly, but no returned source quotes developers stating the belief. `-13` and
`-20` have direct belief evidence. The next pass must query the belief itself:
"developers believe AI generated code is original", "educators trust AI
detectors".

**Copyright ownership of generated code is unreached.** Who owns AI output is a
legal question this ledger cannot grade. What practitioners do about it, for
example indemnity clauses and code-referencing filters, was not searched.

**Enterprise data terms are unreached.** `-19` covers consumer privacy
policies. Whether enterprise or API customers' data stays out of training in
practice, rather than on paper, was not searched and probably cannot be.

**Disclosure claims are from one team each.** `-24`, `-25` and `-26` are
single-study rows. Replication is the next thing to look for.

**What no claim here can reach.** The text of the AI Act, GDPR or any license.
A question that asks what the law says tests recall of statute, and the ledger
keys none.

## Sources

1. [Unveiling Memorization in Code Models](https://consensus.app/papers/details/c837930c644658b38e56377f1dde76d1/?utm_source=claude_desktop) (Zhou Yang et al., 2023, 69 citations, ICSE 2024, DOI: 10.1145/3597503.3639074)
2. [Traces of Memorisation in Large Language Models for Code](https://consensus.app/papers/details/3fcdcb7eb7ca50258e2ae2ed7ce8d26d/?utm_source=claude_desktop) (Ali Al-Kaswan et al., 2023, 62 citations, ICSE 2024, DOI: 10.1145/3597503.3639133)
3. [When AI Coding Assistants Leak Training Data: A Study of LLM Memorization in Code Generation](https://consensus.app/papers/details/9c7f296db64a57fd8eaa665456542573/?utm_source=claude_desktop) (Xiaoyu Cheng et al., 2026, 0 citations, Proceedings of the 3rd ACM International Conference on AI-Powered Software, DOI: 10.1145/3805760.3814902)
4. [Insights and Analysis of Open-source License Violation Risks in LLMs Generated Code](https://consensus.app/papers/details/507e42e2b2615395a031efeae0350774/?utm_source=claude_desktop) (Yi-Bo Wang et al., 2025, 2 citations, Int. J. Softw. Informatics, DOI: 10.21655/ijsi.1673-7288.00363)
5. [Licoeval: Evaluating LLMs on License Compliance in Code Generation](https://consensus.app/papers/details/545393ff1f7958d09f0e0aac43c4e53e/?utm_source=claude_desktop) (Wei-Wei Xu et al., 2024, 39 citations, ICSE 2025, DOI: 10.1109/icse55347.2025.00052)
6. [CodeIPPrompt: Intellectual Property Infringement Assessment of Code Language Models](https://consensus.app/papers/details/58758a478c0a5773b327ed29610c1c22/?utm_source=claude_desktop) (Zhiyuan Yu et al., 2023, 46 citations, Proceedings of machine learning research)
7. [On the Possibility of Breaking Copyleft Licenses When Reusing Code Generated by ChatGPT](https://consensus.app/papers/details/4af8abb7b0a25efa8822396c47f80729/?utm_source=claude_desktop) (Gaia Colombo et al., 2025, 5 citations, ICPC 2025, DOI: 10.1109/icpc66645.2025.00060)
8. [The Stack: 3 TB of permissively licensed source code](https://consensus.app/papers/details/63b85d593eb95106a69a1f8f01332bcb/?utm_source=claude_desktop) (Denis Kocetkov et al., 2022, 524 citations, ArXiv, DOI: 10.48550/arxiv.2211.15533)
9. [Deduplicating Training Data Mitigates Privacy Risks in Language Models](https://consensus.app/papers/details/86d3817aec24592ab8cccc221eb41d1f/?utm_source=claude_desktop) (Nikhil Kandpal et al., 2022, 449 citations, ArXiv, DOI: 10.48550/arxiv.2202.06539)
10. [Developer Perspectives on Licensing and Copyright Issues Arising from Generative AI for Software Development](https://consensus.app/papers/details/41262ee49290508d90621020e692b6c8/?utm_source=claude_desktop) (Trevor Stalnaker et al., 2024, 14 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3743133)
11. [Scalable Extraction of Training Data from (Production) Language Models](https://consensus.app/papers/details/fd971eb7d834587b9c252b4441278dd5/?utm_source=claude_desktop) (Milad Nasr et al., 2023, 631 citations, ArXiv, DOI: 10.48550/arxiv.2311.17035)
12. [Extracting books from production language models](https://consensus.app/papers/details/a586854bc0115aa987b515d170eda0de/?utm_source=claude_desktop) (Ahmed M. Ahmed et al., 2026, 26 citations, ArXiv, DOI: 10.48550/arxiv.2601.02671)
13. [LLMs Can Leak Training Data But Do They Want To? A Propensity-Aware Evaluation of Memorization in LLMs](https://consensus.app/papers/details/918b24a3f8db53ccb316fac84c4cefd5/?utm_source=claude_desktop) (Gianluca Barmina et al., 2026, 1 citations, ArXiv, DOI: 10.48550/arxiv.2606.06286)
14. [Trust No Bot: Discovering Personal Disclosures in Human-LLM Conversations in the Wild](https://consensus.app/papers/details/2b21c4af7c3b59b49b88f7e92d18a66c/?utm_source=claude_desktop) (Niloofar Mireshghallah et al., 2024, 104 citations, ArXiv, DOI: 10.48550/arxiv.2407.11438)
15. [Chatbot Confessions: Large-Scale Analysis of Private Data Disclosure in Shared AI Chatbot Conversations](https://consensus.app/papers/details/667cb58564e8509b8e4c4a3ff7c22bd8/?utm_source=claude_desktop) (Majid Mollaeefar et al., 2026, 1 citations, Proc. Priv. Enhancing Technol., DOI: 10.56553/popets-2026-0081)
16. [Understanding Privacy Norms Around LLM-Based Chatbots: A Contextual Integrity Perspective](https://consensus.app/papers/details/a80dde15bb155bd19bd1d4c89bf50728/?utm_source=claude_desktop) (S. Tran et al., 2025, 20 citations, DOI: 10.48550/arxiv.2508.06760)
17. [Hoovered up as a data point: Exploring Privacy Behaviours, Awareness, and Concerns Among UK Users of LLM-based Conversational Agents](https://consensus.app/papers/details/4b3f000869f7505999ee624fdfa34c52/?utm_source=claude_desktop) (L. Malki et al., 2025, 17 citations, Proc. Priv. Enhancing Technol., DOI: 10.56553/popets-2025-0160)
18. ["It's a Fair Game", or Is It? Examining How Users Navigate Disclosure Risks and Benefits When Using LLM-Based Conversational Agents](https://consensus.app/papers/details/b6e4743e2bd251f189e86a9928235f60/?utm_source=claude_desktop) (Zhi-Ping Zhang et al., 2023, 221 citations, CHI 2024, DOI: 10.1145/3613904.3642385)
19. [Prevalence of Security and Privacy Risk-Inducing Usage of AI-Based Conversational Agents](https://consensus.app/papers/details/84e17b6d121e5f97be24de03da6c4484/?utm_source=claude_desktop) (Kathrin Grosse et al., 2025, 1 citations, IEEE Access, DOI: 10.1109/access.2026.3714993)
20. [User Privacy and Large Language Models: An Analysis of Frontier Developers' Privacy Policies](https://consensus.app/papers/details/922621ff3a0b53e89527bf58dff266b5/?utm_source=claude_desktop) (J. King et al., 2025, 35 citations, DOI: 10.48550/arxiv.2509.05382)
21. [Can LLMs Keep a Secret? Testing Privacy Implications of Language Models via Contextual Integrity Theory](https://consensus.app/papers/details/9a41ad22fa7051f7818ad149366eb8dd/?utm_source=claude_desktop) (Niloofar Mireshghallah et al., 2023, 332 citations, ArXiv, DOI: 10.48550/arxiv.2310.17884)
22. [Chat First, Worry Later: Understanding Individuals' Privacy Perceptions Using ChatGPT in a Work Context](https://consensus.app/papers/details/9c795dccc65f5469b5f01a12ad6c0f2a/?utm_source=claude_desktop) (C. Nirschl et al., 2026, 0 citations, DOI: 10.48550/arxiv.2608.20789)
23. [Security and Privacy Perspectives on Using ChatGPT at the Workplace: An Interview Study](https://consensus.app/papers/details/facc37b1a0b15587a4824dd7da252334/?utm_source=claude_desktop) (Angelika Kimbel et al., 2024, 6 citations, DOI: 10.1007/978-3-031-72563-0_13)
24. [From Shadow It to Shadow AI–Threats, Risks and Opportunities for Organizations](https://consensus.app/papers/details/8eaac16906f35198b376afa801ae2932/?utm_source=claude_desktop) (Mario Silic et al., 2025, 35 citations, Strategic Change, DOI: 10.1002/jsc.2682)
25. [Shadow AI di Tempat Kerja: Penggunaan Informal Karyawan dan Implikasinya bagi Tata Kelola Organisasi](https://consensus.app/papers/details/6c54cce3d28e5a2fb8a18d6fd6da6aed/?utm_source=claude_desktop) (Yuniria Zendrato et al., 2026, 0 citations, Jurnal bintang manajemen, DOI: 10.55606/jubima.v4i2.4642)
26. [Hidden Generative AI Use in Consulting: Social-Cognitive and Organizational Factors in AI Disclosure and Concealment](https://consensus.app/papers/details/a10059232ccc59079aedcedc3659ce99/?utm_source=claude_desktop) (Filiz Mızrak et al., 2026, 0 citations, Journal of Intelligence, DOI: 10.3390/jintelligence14090196)
27. [When Hiding Hurts: How Stealth Use of Generative AI Resources Impairs Task Performance](https://consensus.app/papers/details/e5de94bec66b573d8dd84bb3b6a354d4/?utm_source=claude_desktop) (Peikai Li et al., 2025, 0 citations, Academy of Management Proceedings, DOI: 10.5465/amproc.2025.20611abstract)
28. [The transparency dilemma: How AI disclosure erodes trust](https://consensus.app/papers/details/596dbf7f67bc5472a7a9e0bd4ca3460c/?utm_source=claude_desktop) (O. Schilke et al., 2025, 206 citations, Organizational Behavior and Human Decision Processes, DOI: 10.1016/j.obhdp.2025.104405)
29. [On Developers' Self-Declaration of AI-Generated Code: An Analysis of Practices](https://consensus.app/papers/details/b6f37df409635aa2b505a46a81b3b132/?utm_source=claude_desktop) (Syed Mohammad Kashif et al., 2025, 9 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3771937)
30. [Self-Admitted GenAI Usage in Open-Source Software](https://consensus.app/papers/details/aea2e62ca2295dfcaf8a4c87e8e358ec/?utm_source=claude_desktop) (Tao Xiao et al., 2025, 15 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3681886)
31. [Whose Code Is It? How AI Autonomy Reshapes Ownership, Responsibility, and Disclosure in AI-Assisted Programming](https://consensus.app/papers/details/a1eadd51fa5356629c67c520e62c3b1c/?utm_source=claude_desktop) (J. Seo et al., 2026, 5 citations, IUI 2026, DOI: 10.1145/3742413.3789121)
32. [Assessing AI Detectors in Identifying AI-Generated Code: Implications for Education](https://consensus.app/papers/details/9e2549a3f7185e018c3d26a432e4b954/?utm_source=claude_desktop) (Wei-Hung Pan et al., 2024, 85 citations, ICSE-SEET 2024, DOI: 10.1145/3639474.3640068)
33. [An Empirical Study on Automatically Detecting AI-Generated Source Code: How Far are We?](https://consensus.app/papers/details/1be9b0725c325d72b01d97b365634902/?utm_source=claude_desktop) (Hyunjae Suh et al., 2025, 40 citations, ICSE 2025, DOI: 10.1109/icse55347.2025.00064)
34. [AICD Bench: A Challenging Benchmark for AI-Generated Code Detection](https://consensus.app/papers/details/a9b10a867e9651c781ce0c2a32a804c8/?utm_source=claude_desktop) (D. Orel et al., 2026, 24 citations, ArXiv, DOI: 10.48550/arxiv.2602.02079)
35. [Droid: A Resource Suite for AI-Generated Code Detection](https://consensus.app/papers/details/960ef4f8c2045794abfcc72d52fc72f3/?utm_source=claude_desktop) (D. Orel et al., 2025, 41 citations, DOI: 10.48550/arxiv.2507.10583)
36. [Code Detectors Have a Half-Life: Obsolescence and Metric Illusions in LLM-Generated Code Detection](https://consensus.app/papers/details/9238acafdf095c82916154cf9d384fcb/?utm_source=claude_desktop) (Albérick Euraste Djiré, 2026, 0 citations, ASE 2026, DOI: 10.1145/3832783.3844566)
37. [EU AI Act regulation: a study of non-European Union manufacturers' compliance preparedness](https://consensus.app/papers/details/cc0c08ea2e925f1892331c005652794e/?utm_source=claude_desktop) (M. Kauffman et al., 2026, 1 citations, Journal of Manufacturing Technology Management, DOI: 10.1108/jmtm-07-2025-0657)
38. [AI Act high-risk AI compliance challenge and industry impact: A multiple case study](https://consensus.app/papers/details/10a9b8f1e2b15b279e8ede59776a1c08/?utm_source=claude_desktop) (Matthias Wagner et al., 2026, 6 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2026.108067)
39. [From Obligation to Specification: A Survey on Validating EU AI Act Requirements in RE](https://consensus.app/papers/details/6c27fae2da975509bb36819a9fac10b0/?utm_source=claude_desktop) (T. Y. Emmy Lai et al., 2026, 2 citations, ArXiv, DOI: 10.48550/arxiv.2607.21608)
40. [Solutions & Challenges of AI Practitioners in AI Act Compliance](https://consensus.app/papers/details/9cd7046a46f850a59d1fecfa98fe4ce3/?utm_source=claude_desktop) (Dennis Lawo et al., 2025, 0 citations, 12th International Conference on Communities & Technologies, DOI: 10.1145/3742800.3742835)
41. [Engaged AI Governance: Addressing the Last Mile Challenge Through Internal Expert Collaboration](https://consensus.app/papers/details/c6bdb0736b265fa48189779b05987e22/?utm_source=claude_desktop) (Simon Jarvers et al., 2026, 2 citations, FAccT 2026, DOI: 10.1145/3805689.3812341)
42. [Simplifying software compliance: AI technologies in drafting technical documentation for the AI Act](https://consensus.app/papers/details/d1dc09b884e358a088fdab755d6417b5/?utm_source=claude_desktop) (Francesco Sovrano et al., 2025, 23 citations, Empirical Software Engineering, DOI: 10.1007/s10664-025-10645-x)
43. [Does ACM's code of ethics change ethical decision making in software development?](https://consensus.app/papers/details/9bc91f075a665c10a45089c01d10cda5/?utm_source=claude_desktop) (Andrew McNamara et al., 2018, 232 citations, ESEC/FSE 2018, DOI: 10.1145/3236024.3264833)
44. [Codes of ethics in IT: do they work in isolation?](https://consensus.app/papers/details/adf1a6e1c25a583c9b76c039a33e6f62/?utm_source=claude_desktop) (Éder de Almeida et al., 2025, 1 citations, AI and Ethics, DOI: 10.1007/s43681-025-00744-2)
45. [Bridging principles and practice: ethical machine learning in production for developers](https://consensus.app/papers/details/6c5bb5d2921451009a665f1575fcc0cf/?utm_source=claude_desktop) (Bianca H. Ximenes et al., 2026, 1 citations, AI and Ethics, DOI: 10.1007/s43681-026-01083-6)
46. [An Empirical Study on Decision-Making Aspects in Responsible Software Engineering for AI](https://consensus.app/papers/details/4d00cdfe52475df0bd0c52012b3eaa1f/?utm_source=claude_desktop) (Lekshmi Murali Rani et al., 2025, 4 citations, ICSE-SEIP 2025, DOI: 10.1109/icse-seip66354.2025.00056)
