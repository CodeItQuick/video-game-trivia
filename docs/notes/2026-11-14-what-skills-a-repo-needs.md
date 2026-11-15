# What skills a repository needs

A reading of the main writing on agent skills, done on 2026-11-14. It answers two questions: which skills a repository must have, and where tribal knowledge goes.

## What the key writers say

**Anthropic, Claude Code team (Thariq, 2026).** Anthropic runs hundreds of internal skills in nine groups: library or API reference, product verification, data fetching, business process automation, code scaffolding, code quality and review, CI/CD and deployment, runbooks, and infrastructure operations. A good skill fits one group. Verification skills had the largest measured effect on output quality. The Gotchas section is the part with the most value, and it grows from real failures. The team logs skill calls with a `PreToolUse` hook to find skills that undertrigger. Most strong skills started as a few lines and one gotcha.

**Anthropic engineering (Zhang, Lazuka and Murag, 2025).** Start with evaluation. Run the agent on representative tasks, find the gaps, and then build a skill for each gap. Watch how Claude uses the skill, and ask it what went wrong when it goes off course. The name and the description decide whether the skill triggers.

**Jesse Vincent, Superpowers (2025).** Extract skills from your own process and from past transcripts. He fed about 2,249 files of lessons and corrections from earlier chats back to Claude. His first skill was a skill for writing skills. He tests skills under pressure, with persuasion principles from Cialdini.

**Simon Willison (2025).** Skills cost a few dozen tokens each until they load, so a repository can hold many. He predicts that skills will matter more than MCP.

**Gloaguen et al., arXiv 2602.11988 (2026).** This is the counterpoint. Repository context files such as `AGENTS.md` often lowered task success and raised inference cost by more than 20%. Always-loaded context has a cost. Load knowledge on demand, and keep only facts that are always true in the context file.

## What this means for this repository

1. The nine groups show the gaps. This repo has skills for scaffolding (`adding-a-quiz`), code quality (`writing-tests`) and process (`maintaining-the-backlog`). It has no skill for deployment or runbooks, and it has no product verification skill that drives the app.
2. Verification has the best return. A `reviewing-keys` skill is a verification skill, and the key reviews found 17 wrong keys.
3. Tribal knowledge goes into a Gotchas section in the skill that owns the area. For example, "append, never insert" (QUIZ-226) belongs in `keying-a-bank-to-its-ledger`. Facts that are always true stay in `CONTEXT.md`.
4. The skill-usage count from 2026-11-14 matches the Anthropic practice. A `PreToolUse` hook that logs each `Skill` call replaces the transcript scan.

## Reading list

- [Lessons from building Claude Code: How we use skills](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/), by Thariq of the Claude Code team.
- [Equipping agents for the real world with Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills), Anthropic engineering.
- [Superpowers: How I'm using coding agents in October 2025](https://blog.fsck.com/2025/10/09/superpowers/), by Jesse Vincent.
- [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/), by Simon Willison. His [skills tag](https://simonwillison.net/tags/skills) collects his later posts.
- [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/pdf/2602.11988), Gloaguen et al.
- [AI Agents Made Tribal Knowledge Executable](https://blueyonderdesign.substack.com/p/ai-agents-made-tribal-knowledge-executable), an essay on tribal knowledge.
- [awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills), a curated list of skills to borrow from.
