# Deployment Pipeline Questions: Building on LLM APIs Lessons

The affirmed team rules (`aidlc/spaces/default/memory/team.md`, `## Deployment`) answer each question. So no question went to the person.

## Question 1
What deployment strategy?

A. Blue/green
B. Canary
C. Rolling
D. The existing Vercel deploy: one serverless function plus static files, a preview for each branch
X. Other (please specify)

[Answer]: D [memory:M1]

## Question 2
What environment promotion gates?

A. dev, staging, production with automated gates
B. A branch preview, then `main` through a GitHub pull request
C. No gates
X. Other (please specify)

[Answer]: B [memory:M2]

## Question 3
What approval workflow for production?

A. The person merges the pull request and deploys. Agents never push
B. An automated approval
X. Other (please specify)

[Answer]: A [memory:M3]

## Question 4
What rollback procedure?

A. Revert the lesson commits and rebuild `server/src/domain/dist`
B. A blue/green switch back
X. Other (please specify)

[Answer]: A [memory:M4]

## Question 5
What feature flag strategy?

A. No feature flag. The lessons are data, and they ship with the deploy
B. A flag service
X. Other (please specify)

[Answer]: A [memory:M1]

## Sources

- M1: `team.md`, "Vercel hosts the app as one serverless function plus static files (`server/vercel.json`). Each branch gets a preview deployment."
- M2: `team.md`, "Finished work reaches `main` through a GitHub pull request."
- M3: `team.md`, "Agents never push code to a remote. The person pushes and deploys."
- M4: `team.md`, "This intent ships lesson data only, with no migration. Rollback is a revert of the lesson commits plus a rebuild of `server/src/domain/dist`."
