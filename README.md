# QA Automation Portfolio

[![Playwright CI](https://github.com/Danny055/qa-automation-portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/Danny055/qa-automation-portfolio/actions/workflows/tests.yml)
[![Java CI](https://github.com/Danny055/qa-automation-portfolio/actions/workflows/java-tests.yml/badge.svg)](https://github.com/Danny055/qa-automation-portfolio/actions/workflows/java-tests.yml)

A QA automation project demonstrating browser UI automation and API testing with two independent frameworks: **Playwright and TypeScript**, and **Java 21 with Selenium WebDriver, REST Assured, and TestNG**. Both frameworks test a local Node.js demo application and run in separate GitHub Actions workflows.

## Project overview

The project includes UI and API tests, reusable page objects, failure diagnostics, and CI workflows. The Playwright framework uses the Playwright Test runner with Chromium. The Java framework uses Selenium WebDriver for UI tests and REST Assured for API tests, with TestNG to organize execution and the Maven Wrapper to run Maven without a separate Maven installation.

The local demo application runs at `http://127.0.0.1:3000`. It provides a sign-in page and JSON endpoints for health checks and user validation.

## Technology stack

| Area | Playwright framework | Java framework |
| --- | --- | --- |
| Language and runtime | TypeScript, Node.js | Java 21 |
| Build and dependencies | npm | Maven Wrapper |
| UI automation | Playwright Test, Chromium | Selenium WebDriver, Chrome |
| API testing | Playwright API request fixture | REST Assured |
| Test runner | Playwright Test | TestNG |
| Design and synchronization | Login Page Object Model | Login Page Object Model, explicit waits |
| Reporting and diagnostics | HTML report, failure screenshots and traces | Maven Surefire reports, failure screenshots |
| CI | GitHub Actions | GitHub Actions |

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       ├── tests.yml                         # Playwright CI
│       └── java-tests.yml                    # Java CI
├── demo/
│   └── server.js                             # Node.js demo UI and API
├── tests/                                    # Playwright + TypeScript
│   ├── api/
│   │   └── users.spec.ts                     # Health and user API checks
│   ├── pages/
│   │   └── LoginPage.ts                      # Playwright login page object
│   └── ui/
│       └── login.spec.ts                     # Login UI scenarios
├── java-automation/                          # Java automation framework
│   ├── .mvn/wrapper/
│   │   └── maven-wrapper.properties
│   ├── src/test/java/com/danny/qa/
│   │   ├── api/
│   │   │   ├── HealthApiTest.java
│   │   │   └── UsersApiTest.java
│   │   ├── base/
│   │   │   └── BaseTest.java                 # WebDriver lifecycle and screenshots
│   │   └── ui/
│   │       ├── LoginPage.java                # Selenium page object and waits
│   │       └── LoginTest.java
│   ├── mvnw                                  # Maven Wrapper (macOS/Linux)
│   ├── mvnw.cmd                              # Maven Wrapper (Windows)
│   ├── pom.xml                               # Java dependencies and build config
│   └── testng.xml                            # TestNG suite configuration
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## Prerequisites

- Git
- Node.js and npm (the Playwright CI workflow uses Node.js 22)
- Java Development Kit (JDK) 21
- Google Chrome for local Java/Selenium UI tests

The Maven Wrapper obtains the configured Maven distribution when needed. You do not need to install Maven separately.

## Get the project

```bash
git clone https://github.com/Danny055/qa-automation-portfolio.git
cd qa-automation-portfolio
```

## Install Playwright dependencies

Install the packages from the lockfile and the Chromium browser used by the tests:

```bash
npm ci
npx playwright install chromium
```

## Run Playwright tests

The Playwright configuration starts `demo/server.js` automatically when tests run.

Run all Playwright tests:

```bash
npm test
```

Run only UI or API tests:

```bash
npm run test:ui
npm run test:api
```

Open the HTML report after a test run:

```bash
npm run report
```

The Playwright UI scenarios cover valid and invalid sign-in, the page title, and accessible form labels. API scenarios cover health, user data, invalid user IDs, and an unknown API route. The configuration retains screenshots and traces on failure and generates an HTML report.

## Install and run Java tests

Make sure JDK 21 and Chrome are installed. Java dependencies are downloaded by the Maven Wrapper when the suite runs.

The Java tests expect the demo server at `http://127.0.0.1:3000`. Start the server from the repository root in one terminal and leave it running:

```bash
node demo/server.js
```

In a second terminal, run the Java test suite from `java-automation`.

macOS/Linux:

```bash
cd java-automation
./mvnw --batch-mode test
```

Windows PowerShell:

```powershell
cd java-automation
./mvnw.cmd --batch-mode test
```

TestNG executes the API and UI packages. The API tests cover the health endpoint, a valid user, invalid user IDs, and an unknown API route. The UI tests cover successful and unsuccessful sign-in. The Selenium page object uses explicit waits; failed UI tests save screenshots in `java-automation/screenshots/`.

## Demo application

The demo server is implemented using Node.js built-in modules, so it does not require a separate application dependency installation.

| Request | Behavior |
| --- | --- |
| `GET /` | Serves the sign-in page |
| `GET /api/health` | Returns a JSON healthy status |
| `GET /api/users/1` | Returns the demo user record |
| `GET /api/users/{id}` for an unknown ID | Returns a JSON 404 response |
| Unknown paths under `/api/` | Return a JSON 404 response |

For the demo sign-in success scenario, use `qa@example.com` and `CorrectHorse1!`. These credentials are only for the local demo application.

## GitHub Actions CI/CD

Both workflows run on pushes and pull requests. The badges at the top of this README link to each workflow’s status page.

- **Playwright Tests** — [workflow file](.github/workflows/tests.yml). Sets up Node.js, installs dependencies and Chromium, runs `npm test`, and uploads the HTML report artifact even when tests fail.
- **Java Automation Tests** — [workflow file](.github/workflows/java-tests.yml). Sets up Java 21, Node.js, and Chrome; starts the demo server; waits for `/api/health`; and runs the Maven Wrapper suite. It uploads Maven test reports after success or failure and uploads failure screenshots when present.

Open the repository’s **Actions** tab to view run logs and download artifacts. GitHub Actions runs provide the latest verified test results; this README does not claim test counts or pass results.

## Engineering practices demonstrated

- Separating UI automation and API testing concerns
- Applying the Page Object Model to encapsulate page interactions
- Using explicit waits for Selenium UI synchronization
- Checking API status codes, response data, and error responses
- Running Java builds through the Maven Wrapper
- Starting a test dependency and checking its health before CI execution
- Preserving test reports and failure diagnostics as CI artifacts
- Keeping the Playwright and Java workflows independent

## Author

**Danny055** · [GitHub profile](https://github.com/Danny055)
