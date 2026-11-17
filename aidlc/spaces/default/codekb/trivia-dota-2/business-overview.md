# Business Overview

Focused scan for intent `llm-lessons`. It covers the lesson system and the How LLMs Work area only.

## Purpose

The app is a quiz and assessment app for developer skills. It has role tracks with branches. Each branch plays a question bank of 400 questions in four tiers (junior, mid, senior, staff). A research ledger in `docs/research/practice/<area>.md` grades every claim that a question keys.

## Lessons

A lesson is study material for one branch. It is a game of step pages that teaches one mechanism from graded ledger claims, with at most 900 words of prose. Each lesson ends in a boss fight of up to five bank questions on its claims. A player opens the lesson list from the branch card on the track page (`?lessons=<area>`). The results page points to the lessons of the weakest topic.

Three areas have lessons today:

| Area | Lessons | Groups |
|---|---|---|
| `agentic_coding` (Agents & Tool Use) | 26 | 6 |
| `prompting` | 35 | 6 |
| `llm_evaluation` (Evaluating LLM Output) | 24 | 6 |

## How LLMs Work today

- Branch `llm-fundamentals` on the AI-Assisted Developer track. Area `llm_fundamentals`.
- Bank: 400 questions, 100 a tier, in six categories: Sampling & Reproducibility, Tokens & Training, Hallucination & Fabrication, Confidence & Calibration, Self-Correction & Sycophancy, Model Versions & Scale.
- Ledger: maturity L4, 7 passes, last researched 2026-11-01. 131 rows: 15 strong, 91 moderate, 18 folklore, 2 contested, 5 retired. The 106 strong and moderate rows each key a question, so all 106 are lesson candidates.
- Lessons: none. No lesson plan note and no lesson ticket exist for this area.

## Ledger scope rules that bound the lessons

The ledger leaves these subjects to other ledgers (ADR 0003): prompt wording and chain of thought (`prompting`), retrieval and long-context position effects (`context_retrieval`), benchmark contamination (`llm_evaluation`), and the supply-chain attack (`security`). Every claim names its model generation. A lesson inherits these limits.

See `component-inventory.md` for the parts and `architecture.md` for the flows.
