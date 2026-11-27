# Deployment Strategy: Building on LLM APIs Lessons

**Strategy:** the existing Vercel deploy. A preview for the branch, then production on the merge to `main`. No blue/green or canary step applies, because Vercel swaps the whole deployment at once.

## Why this is safe

- The change adds lesson data and the literals that test it. It changes no route, no schema and no frontend component.
- The lesson page already shows four other areas from the same code path.

## Smoke test after a deploy

1. Open the AI-Assisted Developer track and the Building on LLM APIs branch.
2. Check that the branch lists 40 lessons in six groups.
3. Open `fewer-tools-in-front-of-the-model` and `what-an-integration-costs-to-keep`, and step through each to its boss fight.

If a step fails, use `rollback-runbook.md`.

## Health signal

The Vercel function logs show no new error on `/api/lessons` after the deploy.
