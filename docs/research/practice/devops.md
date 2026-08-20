# Devops — Practice Evidence

- **Area:** `devops`
- **Banks:** `domain/src/devops_questions/{sre,platform,staff}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-09

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| devops-01 | Continuous delivery practices reduce change failure rates and improve IT performance | | — | [1] | — |
| devops-02 | Mature CI/CD implementation increases deployment frequency, reduces lead time, and improves system stability through a lower change failure rate | | — | [2] | — |
| devops-03 | Higher DevOps maturity is associated with faster and safer software delivery, with effects moderated by culture, leadership, regulation level, legacy burden, and team scale | | — | [3] | — |
| devops-04 | Higher technical debt density is associated with degraded deployment frequency, longer lead time for changes, and higher change failure rate | | — | [4] | — |
| devops-05 | Trunk-based development favors fast-paced projects with experienced, smaller teams, while branch-based development suits larger, less experienced teams better | | — | [5] | — |
| devops-06 | Developing on mainline (via feature toggles, or branch by abstraction for larger changes) is more suited to continuous delivery than branch-by-feature workflows | | — | [6] | — |
| devops-07 | Large tech companies use trunk-based development with feature toggles to avoid branch-merging challenges, though the literature lacks empirical evidence for the benefits and limitations of feature toggles | | — | [7] | — |
| devops-08 | DevOps adoption improves software delivery speed and software/code quality through more frequent releases | | — | [8] | — |
| devops-09 | The most commonly reported benefits of DevOps adoption in implementation case studies are faster time-to-market and improved synergy/automation, while reduction in failed changes and security issues are less commonly reported | | — | [9] | — |
| devops-10 | Successful DevOps adoption is hindered by organizational culture, technical infrastructure gaps, skill gaps, regulatory compliance requirements, and resource constraints | | — | [10] | — |
| devops-11 | DevOps adoption success factors span technical, organizational, and social/cultural dimensions, with nearly 100 distinct critical success factors identified across the literature | | — | [11] | — |
| devops-12 | Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature | | — | [12] | — |
| devops-13 | Psychological safety in agile software teams arises from openness, a no-blame culture, collective decision-making, and leadership ownership — not from team autonomy, technical safety-net practices, or slack time | | — | [13] | — |
| devops-14 | In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance | | — | [14] | — |
| devops-15 | Team norm clarity predicts software developers' self-assessed team performance and job satisfaction more strongly than psychological safety does | | — | [15] | — |
| devops-16 | Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues | | — | [16] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-09 | L1 | 5 | 16 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software delivery performance deployment frequency lead time change failure rate`
- `continuous delivery practices organizational performance empirical study`
- `trunk based development branching strategy delivery performance`
- `DevOps adoption outcomes systematic literature review`
- `psychological safety organizational culture software team performance`

## Open gaps

Most worth grading first at L2: **devops-01, devops-02, devops-03** — these are the core
DORA/software-delivery-performance claims that `sre.ts` and `platform.ts` most likely lean on.
Of their three sources, only [1] (Forsgren et al., 2015, 25 citations) is a genuinely citable
anchor. [2] and [3] are venue-weak — both are 0-citation 2025 papers (a desk-research conference
review and a journal of uncertain standing) — and need corroboration before L2 leans on them for
anything above `moderate`. The same caution applies to devops-04's sole source [4], a 0-citation
2026 paper in *American Impact Review*. **devops-13 through devops-16** (psychological safety) are
the next tier — well-studied in software-specific contexts with named-author, moderate-to-high-
citation sources, directly relevant to `staff.ts` questions about team culture and leadership.

What the five queries did not reach, and should be targeted next:

- **SRE-specific practices** — no query touched observability, error budgets, blameless
  postmortems, on-call/incident-response practice, or SLO-setting directly. The `sre.ts` bank
  likely needs a dedicated L1 query such as `site reliability engineering error budgets incident
  response empirical study` or `blameless postmortem incident response practice outcomes`.
- **Platform engineering / internal developer platforms** — DevOps-maturity and DevSecOps
  results surfaced tooling and IaC as correlates of delivery performance, but no query asked
  about platform engineering, internal developer platforms, or self-service infrastructure as a
  named practice; `platform.ts` likely needs its own L1 pass, e.g. `platform engineering internal
  developer platform adoption outcomes`.
- **Change-approval process / change failure rate causality** — several results mention change
  failure rate as an outcome metric, but none directly tested whether heavier change-approval
  processes reduce or fail to reduce change failure rate (a canonical Accelerate-era claim from
  the ledger template's own example). This needs a targeted L2 query once devops-01/02 are
  graded, not assumed from what came back here.
- **Trunk-based development evidence is thin** — devops-05 through devops-07 rest on a small
  number of single-study sources (one Brazilian-developer survey, one 2017 literature-based
  paper, one open-source feature-toggle study that itself says the literature "lacks evidence").
  This cluster is a candidate for `unsupported` or `folklore` grading rather than `strong` once
  L2 runs, but that judgment is explicitly deferred to the next pass.
- **DevSecOps / security integration** — surfaced repeatedly as a challenge theme in the DevOps
  adoption query but never as a claim with a measured outcome; worth a dedicated query if a
  future bank covers security practice.
- **Does reflexivity mediate the psychological-safety → performance link (devops-14)?** — the
  Buvik et al. snippet states psychological safety has a positive effect on team reflexivity and
  a separate direct effect on team performance, but does not say reflexivity mediates the
  performance effect. That mediation question was dropped from devops-14 during the fix-round-1
  correction (it overreached the snippet) rather than folded into a vaguer claim. If mediation is
  wanted for a question item later, L2 should search for it directly, e.g. `team reflexivity
  mediates psychological safety team performance`, rather than assume it from this source.
- **rookie.ts is out of scope** for this ledger per the task brief and was not researched.

## Sources

1. [The Role of Continuous Delivery in IT and Organizational Performance](https://consensus.app/papers/details/af1c68bc52ca57bc8f614ce818894e36/?utm_source=claude_desktop) (Nicole Forsgren et al., 2015, 25 citations, Unknown Journal)
2. [Redefining Speed and Stability: A Meta Analysis of CI/CD Performance through DORA Metrics](https://consensus.app/papers/details/85b4f1c5b7a252599872cdfc13f78f24/?utm_source=claude_desktop) (Sugianto Universitas Jayabaya, 2025, 0 citations, Digitus : Journal of Computer Science Applications)
3. [EXPLORING THE IMPACT OF DEVOPS MATURITY ON PROJECT SUCCESS: A SYSTEMATIC LITERATURE REVIEW](https://consensus.app/papers/details/b2b6cc7934a0519b95930d0f7dec0606/?utm_source=claude_desktop) (T. Madhushan, 2025, 0 citations, Third Desk Research Conference)
4. [Technical Debt Quantification and Its Impact on Software Delivery Performance: A Cost-Benefit Analysis Framework for Enterprise Systems](https://consensus.app/papers/details/f1b16c4e0a6455218ee007402b0286d9/?utm_source=claude_desktop) (Alexey Karelin et al., 2026, 0 citations, American Impact Review)
5. [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://consensus.app/papers/details/19e39901a0855fd2b449b6ef0cd39008/?utm_source=claude_desktop) (Pedro Lopes et al., 2025, 1 citations, Unknown Journal)
6. [Branching Strategies for Developing New Features within the Context of Continuous Delivery](https://consensus.app/papers/details/98e56c41101b5c2ca31eaf62f6bc0205/?utm_source=claude_desktop) (K. Schneid, 2017, 4 citations, Unknown Journal)
7. [How the adoption of feature toggles correlates with branch merges and defects in open‐source projects?](https://consensus.app/papers/details/353450cd63665fbb9ed500eafce95539/?utm_source=claude_desktop) (Eduardo Smil Prutchi et al., 2020, 7 citations, Software: Practice and Experience)
8. [DevOps Adoption Guidelines, Challenges and Benefits: A Systematic Literature Review](https://consensus.app/papers/details/c551130260b955ceb7bd5e14d65c4f9b/?utm_source=claude_desktop) (Usman Hamza et al., 2024, 5 citations, Journal of Advanced Research in Applied Sciences and Engineering Technology)
9. [DevOps benefits: A systematic literature review](https://consensus.app/papers/details/c655864556c357608c7aa884ead49a60/?utm_source=claude_desktop) (J. Faustino et al., 2022, 37 citations, Software: Practice and Experience)
10. [Challenges Affecting the Successful Adoption of DevOps Practices: A Systematic Literature Review](https://consensus.app/papers/details/0a91db543e4c5acaa247b250202e77e9/?utm_source=claude_desktop) (Akalanka Nayanajith et al., 2024, 7 citations, 2024 4th International Conference on Advanced Research in Computing (ICARC))
11. [DevOps critical success factors - A systematic literature review](https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop) (Nasreen Azad et al., 2023, 72 citations, Inf. Softw. Technol.)
12. [Capabilities and Practices in DevOps: A Multivocal Literature Review](https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop) (Ricardo Amaro et al., 2023, 30 citations, IEEE Transactions on Software Engineering)
13. [Antecedents of psychological safety in agile software development teams](https://consensus.app/papers/details/9eff2b19c7a2531aaac9da42772bbad4/?utm_source=claude_desktop) (A. Alami et al., 2023, 49 citations, Inf. Softw. Technol.)
14. [Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences](https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop) (M. Buvik et al., 2021, 29 citations, Unknown Journal)
15. [Psychological Safety and Norm Clarity in Software Engineering Teams](https://consensus.app/papers/details/4f763cd5111d5429bbebc6834044e137/?utm_source=claude_desktop) (Per Lenberg et al., 2018, 47 citations, 2018 IEEE/ACM 11th International Workshop on Cooperative and Human Aspects of Software Engineering (CHASE))
16. [The role of psychological safety in promoting software quality in agile teams](https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop) (Adam Alami et al., 2024, 23 citations, Empirical Software Engineering)
