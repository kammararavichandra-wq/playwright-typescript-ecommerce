# Playwright TypeScript E-Commerce Automation Framework

UI and API test automation framework built with **Playwright** and **TypeScript**.

- **UI tests:** [Sauce Demo](https://www.saucedemo.com) e-commerce site (login, product sorting, cart, checkout)
- **API tests:** [Restful Booker](https://restful-booker.herokuapp.com) REST API (auth token, full CRUD)

## Tech stack

| Area | Tools |
|---|---|
| Language | TypeScript (Node.js) |
| Test runner | Playwright Test |
| Design | Page Object Model, custom fixtures, data-driven tests (JSON) |
| API | Playwright `APIRequestContext` |
| Browsers | Chromium, Firefox (parallel) |
| Reports | Playwright HTML report, JUnit XML, screenshots, videos and traces on failure |
| CI/CD | GitHub Actions, Jenkins |

## Project structure

```
├── pages/               Page objects (BasePage, LoginPage, InventoryPage, CartPage, CheckoutPage)
├── fixtures/            Custom fixtures that inject page objects and a logged-in session
├── tests/
│   ├── ui/              Login, inventory sorting, cart and checkout specs
│   └── api/             Booking API CRUD specs
├── test-data/           JSON test data for data-driven tests
├── utils/               API client wrapper
├── playwright.config.ts Projects, reporters, retries, base URLs
├── Jenkinsfile          Jenkins pipeline with suite selection
└── .github/workflows/   GitHub Actions pipeline
```

## Getting started

```bash
npm install
npx playwright install
cp .env.example .env      # optional – defaults work without it
```

## Running tests

```bash
npm test                  # all tests (UI on Chromium + Firefox, and API)
npm run test:ui           # UI tests only
npm run test:api          # API tests only
npm run test:smoke        # tests tagged @smoke
npm run test:regression   # tests tagged @regression
npm run test:headed       # watch the browser
npm run report            # open the HTML report
```

## Framework highlights

- **Page Object Model** with a shared `BasePage` for header/cart/menu actions
- **Custom fixtures** (`fixtures/pageFixtures.ts`) – tests receive ready page objects and a `loggedInPage` without repeating login code
- **Stable locators** using `getByTestId` (mapped to `data-test`) and `getByRole`
- **Data-driven tests** – invalid logins and checkout validations generated from JSON
- **Tags** (`@smoke`, `@regression`) to run subsets with `--grep`
- **API testing** – token auth, create/read/update/patch/delete, negative check for missing auth
- **Parallel cross-browser runs**, retries on CI, trace/screenshot/video on failure
- **CI/CD** with GitHub Actions and a parameterised Jenkins pipeline
