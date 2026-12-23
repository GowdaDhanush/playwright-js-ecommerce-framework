# 🛒 E-Commerce End-to-End Automation Framework (Playwright + JS)

A scalable, production-style test automation framework built with **Playwright** and **JavaScript** demonstrating UI end-to-end flows, negative edge-case testing, REST API contract validation, and network request interception.

## 🚀 Key Engineering Features
* **Page Object Model (POM):** Decoupled UI locators and business workflows (`LoginPage`, `InventoryPage`, `CheckoutPage`) for zero code duplication.
* **Data-Driven Testing:** Externalized test credentials, product lists, and checkout payloads in `test-data/users.json`.
* **Hybrid UI + API Coverage:** Combines full browser checkout validation with fast backend REST API contract assertions (`APIRequestContext`).
* **Network Interception (`page.route`):** Simulates asset-blocked/low-bandwidth environments by aborting heavy media requests to verify graceful UI rendering.
* **Parallel Execution & CI/CD:** Configured with 4 parallel workers and GitHub Actions CI workflow (`.github/workflows/playwright.yml`).

## 📂 Project Architecture
```text
├── .github/workflows/   # Automated CI pipeline on push/PR
├── pages/               # Page Object classes (Login, Inventory, Checkout)
├── test-data/           # External JSON test data & expected assertions
├── tests/
│   ├── amazon-flow.spec.js       # E2E purchase & negative validation suite
│   └── api-and-mocking.spec.js   # REST API & network interception suite
└── playwright.config.js # Parallel workers, timeouts & HTML reporter config
```

## ⚡ Quick Start
```bash
# 1. Install dependencies & browsers
npm install
npx playwright install --with-deps

# 2. Run the full suite in parallel
npm test

# 3. Open the interactive HTML report
npm run report
```
