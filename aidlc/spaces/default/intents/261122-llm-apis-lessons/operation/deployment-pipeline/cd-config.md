# CD Configuration: Building on LLM APIs Lessons

This work adds no pipeline and changes no deploy configuration. The existing Vercel project (`server/vercel.json`) deploys it.

## How the change reaches users

1. The person pushes `more-lessons-available`. Vercel builds a preview deployment for the branch.
2. The person adds the preview alias to the Auth0 callback lists, if the alias is new.
3. The person opens a pull request from `more-lessons-available` to `main` and merges it.
4. Vercel deploys `main` to production.

## What ships

- `server/src/domain/dist/lessons/` (committed build output): the 40 lessons, their groups and boss-fight banks.
- No migration, no environment variable, no new dependency.

## Environment promotion matrix

| Environment | Trigger | Gate |
|---|---|---|
| Branch preview | Push of `more-lessons-available` | The person pushes |
| Production | Merge to `main` | The person merges the pull request |

## Feature flags

None. The lessons are data and appear with the deploy.

## Checks before the push

The team has no CI. The person's machine runs `npm test`, `npm --prefix domain run build` and `npm run lint:domain` (`build-and-test/test-results.md`).
