# AutoQA AI | AI Quality Engineering Platform

A TypeScript prototype for turning product requirements into testable, traceable evidence. The repository includes a small working API and contract layer, plus design docs for the larger platform.

## What works today

- A NestJS/Fastify API with a health endpoint, project endpoints, and a domain-event contract validation endpoint.
- Shared domain models and contracts, with automated tests for domain objects and contract validation.
- HTTP tests exercise the real NestJS/Fastify routing stack: readiness, project creation and listing, and the response to an incomplete domain event.
- [GitHub Actions CI](https://github.com/talakalo/AI-Quality-Engineering-Platform/actions/workflows/ci.yml) runs the dependency audit, formatting check, build, type checks, and tests.

## Run locally

Requires Node.js 22 or later.

```bash
npm ci
npm run check
npm run start --workspace @autoqa/api
```

In another terminal, run `curl http://127.0.0.1:3001/health` to check the running API. To see how the API behaves under test, start with [the HTTP tests](apps/api/test/http.test.mjs). They boot the application in-process and do not need an external service or credentials. This is a local demo with in-memory project data, not a production deployment.

## What's planned

The working code is a foundation, not a complete AI testing platform. The proposed workflow spans product discovery, requirement analysis, risk-based test design, Playwright generation and execution, and evidence reporting. These end-to-end capabilities are not demonstrated by the current prototype.

See the [documentation overview](docs/README.md) for the proposed architecture, capability map, and delivery gates. Design documents remain drafts unless explicitly approved.
