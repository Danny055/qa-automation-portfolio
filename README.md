# QA Automation Portfolio — Playwright + TypeScript

A small, runnable portfolio project demonstrating UI automation, API testing,
reliable selectors, assertions, failure artifacts, and CI execution.

## Prerequisites
- Node.js 22 LTS (or a current supported LTS)
- Git

## Run locally
```bash
npm install
npx playwright install chromium
npm test
```

The Playwright webServer setting starts a tiny local demo application automatically.
No external service or credentials are required.

## What's covered
- UI: valid/invalid sign-in flows and accessible form labels
- API: health check, response schema, and not-found behavior
- Reliability: isolated tests, role/label selectors, trace and screenshot on failure
- CI: GitHub Actions workflow runs the suite on pushes and pull requests

## Suggested next improvements
1. Add environment-based configuration for dev/staging URLs.
2. Add fixtures and page objects when the UI grows.
3. Add schema validation and negative API cases.
4. Add database assertions using a disposable test database.
5. Publish the repository and attach a passing CI badge.

## Portfolio note
This is a demonstration project, not production experience. Extend it with a short
test strategy, risk-based coverage rationale, and a sample defect report.
