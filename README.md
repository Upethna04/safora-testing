# Safora Contact Form - Automation Testing

## How to Run

1. Install dependencies:
npm install

2. Install Playwright browsers:
npx playwright install

3. Run tests:
npx playwright test --headed

## Test Cases

| Test | What it does |

| TC01 | Fills form with valid data and verifies all fields |
| TC02 | Submits empty form and verifies page stays same |
| TC03 | Submits invalid email and verifies page stays same |

## Known Limitation - reCAPTCHA

The Safora contact form includes Google reCAPTCHA which is
specifically designed to block automated tools like Playwright.

Because of this:
- TC01 verifies all fields are filled correctly before submission
- TC02 and TC03 verify the form does not navigate away when
  invalid data is submitted
- A successful submission message cannot be verified automatically
  as it requires manual CAPTCHA interaction

This is a common real-world challenge in QA automation.
In a real project this would be handled by disabling CAPTCHA
in a test environment.