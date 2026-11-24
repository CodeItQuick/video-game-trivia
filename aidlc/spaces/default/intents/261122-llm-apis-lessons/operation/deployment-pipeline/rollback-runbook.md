# Rollback Runbook: Building on LLM APIs Lessons

## When to roll back

Roll back when the smoke test in `deployment-strategy.md` fails, or when `/api/lessons` shows new errors after the deploy.

## Fast rollback

In the Vercel dashboard, promote the previous production deployment. This takes effect at once and needs no build.

## Rollback in the code

1. Revert the merge commit of the pull request on `main`, with `git revert -m 1 <merge commit>`.
2. Run `npm --prefix domain run build`, so that `server/src/domain/dist` matches the reverted source.
3. Run `npm test` and `npm run lint:domain`.
4. Commit the rebuilt output with the revert, then push. Vercel deploys `main` again.

The change has no migration. So no database step is needed.

## Escalation

The person who owns the repository decides on a rollback and performs it. Agents never push.
