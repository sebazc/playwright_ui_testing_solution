# Playwright Solution

This project demonstrates Playwright browser tests using the Page Object Model (POM). It tests the Selenium WebDriver with Java demo website and is organized into reusable page classes, custom fixtures, configuration, and spec files.

## Requirements

- Node.js 18 or newer
- npm
- A browser supported by Playwright

## Installation

```powershell
npm install
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root:

```dotenv
BASE_URL=https://bonigarcia.dev/selenium-webdriver-java/
DEFAULT_TIMEOUT=30000
ENV=local
```

`BASE_URL` is required by `playwright.config.ts`. `DEFAULT_TIMEOUT` and `ENV` are read by `config/config.ts` and have fallback values.

## Running Tests

Run the complete test suite:

```powershell
npx playwright test
```

Run a specific test file:

```powershell
npx playwright test tests/webform.spec.ts
```

Run tests with the Playwright UI:

```powershell
npx playwright test --ui
```

Run tests in headed mode:

```powershell
npx playwright test --headed
```

Open the HTML report:

```powershell
npx playwright show-report reports/playwright-report
```

## GitHub Actions

The workflow in `.github/workflows/playwright.yml` runs automatically when code is pushed or a pull request is opened or updated. It can also be started manually from the repository's **Actions** tab using **Playwright Tests** and **Run workflow**.

The workflow runs on an Ubuntu runner and:

1. Checks out the repository and configures Node.js 20 with npm dependency caching.
2. Installs the locked npm dependencies with `npm ci`.
3. Installs Chromium and its Linux system dependencies.
4. Runs `npx playwright test` in CI mode, using the configured demo site as `BASE_URL`.
5. Uploads the `reports/` directory as the `playwright-results` artifact, including when tests fail. Artifacts are retained for 14 days.

To inspect a run, open the repository's **Actions** tab, select the workflow run, and download the `playwright-results` artifact. The test job fails if Playwright reports a failing test.

## How the Project Works

### Specs

Files under `tests/` describe test scenarios. A spec imports the custom test fixture instead of instantiating page objects directly:

```typescript
import { test } from '../fixtures/test.fixture';

test('Verify WebDriver Fundamentals section', async ({ homePage }) => {
    await homePage.goToPage();
    await homePage.verifyWebDriverFundamentalsSection();
});
```

### Page Objects

The classes under `pages/` represent pages or reusable sections of the application.

- `HomePage` locates home-page elements and navigates to chapter pages.
- `pages/chapter3/` contains WebDriver Fundamentals page objects.
- `pages/chapter7/` contains login-related page objects.
- Page methods perform actions or assertions, keeping test specs concise.

For example, `HomePage.goToWebForm()` clicks the Web Form link and returns a `WebFormPage`.

### Fixtures

`fixtures/test.fixture.ts` extends Playwright's test context. It creates a `HomePage` with the current browser `page` and exposes it to tests through the `homePage` fixture.

### Configuration

`playwright.config.ts` defines:

- Test directory: `tests/`
- Test timeout: 30 seconds
- Assertion timeout: 5 seconds
- Parallel test execution
- Retry behavior in CI
- Chromium browser project
- Screenshots, videos, and traces
- HTML and list reporters
- Report and test output directories

The HTML report is written to `reports/playwright-report`, and test artifacts are written to `reports/test-results/`.

## Project Structure

```text
.
├── config/
│   ├── config.ts       # Environment-based shared settings
│   └── url.ts          # Relative application paths
├── .github/
│   └── workflows/
│       └── playwright.yml # GitHub Actions test pipeline
├── fixtures/
│   └── test.fixture.ts # Custom Playwright fixtures
├── pages/
│   ├── home.page.ts
│   ├── chapter3/      # Chapter 3 page objects
│   └── chapter7/      # Chapter 7 page objects
├── reports/           # Generated HTML reports and artifacts
├── tests/             # Playwright test specifications
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Debugging

Run one test with debugging enabled:

```powershell
npx playwright test tests/webform.spec.ts --debug
```

After a retry or failed test, Playwright can preserve a trace. Open it with:

```powershell
npx playwright show-trace reports/test-results
```
