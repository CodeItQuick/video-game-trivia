# Functions — Agent Instructions

Serverless entry point for Netlify deployment. Contains a single file: `server.js`.

## Responsibility

`server.js` wraps the Fastify application for the Netlify Functions runtime. It is a thin adapter — keep it that way. Application logic belongs in `server/src/`, not here.

## When to Edit This Directory

Only modify `server.js` when changing how the serverless adapter initializes or exports the handler. For all other changes (routes, domain logic, session management), edit in `server/` or `domain/` instead.