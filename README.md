# QA Automation Portfolio

A hands-on QA Automation project demonstrating modern UI and API testing practices using Playwright and TypeScript.

## Overview

This project demonstrates automated software testing through browser-based UI tests and REST API validation. It includes a local demo application, reusable test configuration, automated reporting, and a GitHub Actions CI workflow.

## Technology Stack

- **Language:** TypeScript
- **Automation Framework:** Playwright
- **Runtime:** Node.js
- **API Testing:** Playwright APIRequest
- **UI Testing:** Playwright Browser Automation
- **Version Control:** Git / GitHub
- **CI/CD:** GitHub Actions

## Project Structure

```text
qa-automation-portfolio/
├── .github/
│   └── workflows/
│       └── tests.yml
├── demo/
│   └── server.js
├── tests/
│   ├── api/
│   │   └── users.spec.ts
│   └── ui/
│       └── login.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Automated Test Coverage

### API Testing
- Health endpoint validation
- User endpoint response validation
- Missing user / HTTP 404 validation

### UI Testing
- Successful login scenario
- Invalid credentials scenario
- Page title and accessible label validation

## Installation

Clone the repository:

```bash
git clone https://github.com/Danny055/qa-automation-portfolio.git
```

Navigate into the project:

```bash
cd qa-automation-portfolio
```

Install dependencies:

```bash
npm install
```

Install Playwright Chromium:

```bash
npx playwright install chromium
```

## Running Tests

Execute the complete test suite:

```bash
npm test
```

Run tests with the Playwright UI:

```bash
npm run test:ui
```

Generate and view the HTML report:

```bash
npx playwright show-report
```

## Test Results

**Initial execution: 6 tests passed**

| Test Category | Tests | Result |
|---|---:|---|
| API Testing | 3 | Passed |
| UI Testing | 3 | Passed |
| Total | 6 | Passed |

## CI/CD

A GitHub Actions workflow is included to execute the automated test suite as part of the repository's CI pipeline.

## Author

**Danny055**

GitHub: https://github.com/Danny055

---

This project is actively being expanded to demonstrate additional automation frameworks, API testing strategies, and enterprise-level QA practices.