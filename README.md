# Ecommerce Automation Framework

Production-style Playwright and TypeScript automation framework for [Automation Exercise](https://automationexercise.com). It contains strict POM, reusable utilities, Playwright API testing, Allure and HTML reporting, Winston logs, Jenkins CI/CD, and independent UI/API/E2E suites.

## Technology

- Playwright Test + TypeScript
- Page Object Model and PageObjectFactory
- Playwright APIRequestContext
- Allure Playwright
- Winston
- dotenv
- Jenkins

## Architecture

```text
src/pages          Page classes and business methods
src/api            API client, official endpoints, services and models
src/utils          Centralized reusable UI/API/assertion utilities
src/fixtures       Typed Playwright fixtures and lifecycle
src/config         Environment and framework configuration
src/constants      URLs, timeouts and messages
src/logger         Winston logger
src/factory        PageObjectFactory
tests/ui           UI test suites
tests/api          API test suites
tests/e2e          End-to-end purchase flow
test-data          JSON test data
reports            HTML, Allure and artifact outputs
logs               Execution, error and API logs
```

## Installation

```powershell
cd D:\Projects\Playwright\Ecommerce-Automation-Framework
npm install
npx playwright install
npx playwright install-deps
copy .env.example .env
```

Set `.env` values locally. Never commit `.env`.

## Environment

| Variable | Purpose |
|---|---|
| BASE_URL | UI base URL |
| API_BASE_URL | API base URL |
| TEST_USERNAME | User name |
| TEST_PASSWORD | Login/password used by tests |
| TEST_EMAIL | Signup test email fallback |
| TEST_LOGIN_EMAIL | Existing account email for login |
| BROWSER | chromium, firefox or webkit |
| HEADLESS | true or false |
| WORKERS | Parallel worker count |

Fictional card details are used for the demo payment page. Never enter real payment information.

## Execution

```powershell
npm test
npm run test:ui
npm run test:api
npm run test:e2e
npm run test:headed
npm run test:debug
npm run test:smoke
npm run test:regression
npx playwright test tests/ui/login.spec.ts
```

## Reports

```powershell
npm run report:html
npm run report:allure
npm run report:open
npm run clean
```

Playwright HTML is generated in `reports/html-report`; Allure results in `reports/allure-results`; Allure HTML in `reports/allure-report`.

The clean script removes generated reports and artifacts. It does not delete source test data or logs.

## Logging and evidence

Winston writes:

- `logs/execution.log`
- `logs/error.log`
- `logs/api.log`

Passwords and payment card values are not logged. Failures attach screenshots and Playwright retains failed videos and traces. Screenshots use test-name and process/time tokens to prevent parallel filename collisions.

## API coverage

The API layer implements only official endpoints documented at <https://automationexercise.com/api_list>:

- `GET /api/productsList`
- `GET /api/brandsList`
- `POST /api/searchProduct`
- `POST /api/verifyLogin`
- `POST /api/createAccount`
- `PUT /api/updateAccount`
- `DELETE /api/deleteAccount`
- `GET /api/getUserDetailByEmail`

Automation Exercise does not expose cart or order/payment APIs. Cart and purchase coverage is therefore implemented through UI automation and documented in `CartService` and `OrderService`.

## Jenkins

Install these Jenkins plugins:

- NodeJS
- Git
- HTML Publisher
- Allure
- Pipeline
- Credentials Binding

Configure a NodeJS installation named through Jenkins tooling (or update the pipeline to use your configured Node). Add GitHub credentials and a credentials entry named `automation-exercise-credentials` containing test username and password.

The Jenkinsfile supports browser, environment and suite parameters, installs dependencies and browsers, compiles, runs API/UI/E2E stages, publishes reports, and archives evidence even after failure.

## GitHub

```powershell
git init
git add .
git commit -m "Initial enterprise automation framework"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u main
```

## Troubleshooting

- **Browser missing:** run `npx playwright install`.
- **TypeScript errors:** run `npm run compile`.
- **Login account unavailable:** the signup test and E2E test create unique accounts. Set `TEST_LOGIN_EMAIL` only to a known existing account.
- **External website unavailable:** UI/E2E tests depend on Automation Exercise; API tests require network access.
- **Port/report not opening:** run `npm run report:html` or `npm run report:open`.
