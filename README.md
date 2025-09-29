# QA Automation Framework with Playwright

This project is a QA automation framework built using [Playwright].

## Features
- Automated browser testing with Playwright
- Supports Chromium, Firefox, and WebKit
- Parallel test execution
- HTML test reports
- Example tests for login, cart, checkout, and sorting

## Project Structure

├── tests/                        # Test specifications
│   ├── login.spec.js             # Login scenarios (success & failure)
│   ├── cart.spec.js              # Add to cart, remove from cart scenarios
├── playwright.config.js          # Playwright configuration
├── package.json                  # Project metadata and dependencies
├── README.md                     # Project documentation
└── screenshots/                  # Screenshots captured during tests (if enabled)


### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or latest)

### Installation
1. Clone the repository or download the project files.
2. Install dependencies:
   ```powershell
   npm install
   ```

### Running Tests
To run all tests:
npx playwright test

To run a specific test file:
npx playwright test tests/login.spec.js


To view the HTML report after tests:
npx playwright show-report


## Configuration
- Test files are located in the `tests/` directory.
- Browser and test settings can be modified in `playwright.config.js`.

## Website choosen: https://www.saucedemo.com

## Test Scenarios
- **Login:** - `tests/login.spec.js` for login/logout scenarios (success & failure).
- **Cart:** - `tests/cart.spec.js` for add/remove cart scenarios.

## Viewing Test Reports and Screenshots
- After running tests, an HTML report is generated in the `playwright-report` folder.
  - To view it, run: `npx playwright show-report`
- Screenshots of failed tests can be found in the `screenshots/` directory.
- Any manual screenshots taken during test execution are also saved in the `screenshots/` directory.
