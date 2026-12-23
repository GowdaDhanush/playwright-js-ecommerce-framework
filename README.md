# 🛒 E-Commerce End-to-End Test Automation Framework

A UI and API test automation framework built using **Playwright and JavaScript**, following the Page Object Model (POM) design pattern.

This project demonstrates reusable test architecture, end-to-end e-commerce workflows, negative scenario validation, REST API testing, network interception, and automated test execution through GitHub Actions.

## 🚀 Key Features

- **Page Object Model (POM):** Separates page locators and reusable business actions from test scripts.
- **Data-Driven Testing:** Uses external JSON files for test credentials, product data, and test inputs.
- **End-to-End UI Testing:** Automates e-commerce workflows, including login, product selection, cart and checkout.
- **Negative Testing:** Validates invalid inputs and negative user scenarios.
- **API Testing:** Uses Playwright APIRequestContext to perform REST API requests and validate responses.
- **Network Interception:** Uses Playwright's `page.route()` to intercept and abort selected network requests.
- **Authentication State Reuse:** Uses Playwright storage state and a setup project to reuse authenticated sessions.
- **Parallel Execution:** Supports Playwright's parallel test execution.
- **CI/CD Integration:** Integrates automated test execution with GitHub Actions.
- **HTML Reporting:** Generates interactive Playwright HTML reports.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Playwright | Browser and API automation |
| Node.js | Runtime environment |
| JSON | External test data |
| Git & GitHub | Version control |
| GitHub Actions | CI/CD |
| Playwright HTML Reporter | Test reporting |

## 📂 Project Structure

```text
playwright-js-ecommerce-framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   └── CheckoutPage.js
│
├── test-data/
│   └── users.json
│
├── tests/
│   ├── amazon-flow.spec.js
│   └── api-and-mocking.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 🧪 Testing Coverage

### UI Automation
- User login workflows.
- Product selection and validation.
- Shopping cart operations.
- Checkout workflows.
- Negative test scenarios.

### API Testing
- REST API request execution.
- API response validation.
- Status code assertions.
- Response data validation.

### Network Testing
- Request interception using `page.route()`.
- Aborting selected network requests.
- Validating application behaviour under blocked asset conditions.

### Authentication
- Automated authentication setup.
- Saving browser authentication state.
- Reusing authentication state across test execution.

## ⚙️ Installation and Setup

**Prerequisites**
- Node.js
- npm
- Git

**1. Clone the repository**

```bash
git clone https://github.com/GowdaDhanush/playwright-js-ecommerce-framework.git
```

**2. Navigate to the project**

```bash
cd playwright-js-ecommerce-framework
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browser**

```bash
npx playwright install chromium
```

## ▶️ Test Execution

**Run the test suite**

```bash
npm test
```

**Run tests in UI mode**

```bash
npm run test:ui
```

**Run the configured Chromium project**

```bash
npx playwright test --project=chromium
```

**View the HTML report**

```bash
npm run report
```

## 🔄 CI/CD Integration

The project includes a GitHub Actions workflow to automate test execution through the repository's CI pipeline.

The Playwright configuration includes:
- Automated test execution.
- CI-specific retry configuration.
- HTML test reporting.
- Trace collection on the first retry.
- CI worker configuration.

## 📊 Test Reporting

Playwright HTML reports provide:
- Test execution status.
- Passed and failed test cases.
- Execution details.
- Failure information.
- Debugging traces when available.

## 🎯 Project Objective

The objective of this project is to demonstrate practical knowledge of building and maintaining a reusable test automation framework using Playwright and JavaScript, covering UI automation, API validation, negative testing, authentication management, network interception, and CI/CD integration.

---

**Developed using Playwright | JavaScript | Node.js**
