# Playwright + GenAI Testing Framework

A modern test automation framework combining **Playwright** for browser automation with **GenAI (OpenAI)** for intelligent test generation, self-healing locators, and automated reporting.

## 🚀 Features

- **Playwright Integration**: Cross-browser testing (Chromium, Firefox, WebKit)
- **AI Test Generation**: Generate test cases from user stories
- **AI Test Data**: Generate comprehensive test data automatically
- **Self-Healing Locators**: AI-powered locator recovery when elements fail
- **AI Report Summary**: Human-readable test summaries for stakeholders
- **Page Object Model**: Clean, maintainable test architecture
- **CI/CD Ready**: GitHub Actions workflow included

## 📁 Project Structure

```
project-root/
├── tests/                    # Test specifications
│   ├── example.spec.js       # Basic example tests
│   ├── login.spec.js         # Login feature tests
│   └── ai-powered.spec.js    # AI-enhanced tests
├── pages/                    # Page Object Models
│   ├── BasePage.js           # Base page with common methods
│   ├── LoginPage.js          # Login page object
│   └── HomePage.js           # Home/Dashboard page object
├── ai/                       # AI/GenAI utilities
│   ├── aiHelper.js           # Core OpenAI integration
│   ├── generators/           # AI generators
│   │   ├── testCaseGenerator.js
│   │   └── testDataGenerator.js
│   ├── selfHealing/          # Self-healing locators
│   │   └── selfHealingLocator.js
│   └── reporting/            # AI reporting
│       └── reportGenerator.js
├── utils/                    # Helper utilities
│   ├── helpers.js            # Common helper functions
│   └── apiHelper.js          # API testing utilities
├── test-data/                # Test data files
├── .github/workflows/        # CI/CD configuration
├── playwright.config.js      # Playwright configuration
├── package.json
└── .env.example              # Environment template
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js v18 or higher
- npm or yarn
- OpenAI API key (for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd playwright-genai-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Set your OpenAI API key** in `.env`:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

## 🧪 Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run tests with Playwright UI
npm run test:ui

# View HTML report
npm run test:report
```

### Run Specific Tests

```bash
# Run specific test file
npx playwright test tests/login.spec.js

# Run tests matching pattern
npx playwright test -g "login"

# Run on specific browser
npx playwright test --project=chromium
```

## 🤖 AI Features Usage

### Generate Test Cases from User Story

```javascript
import testCaseGenerator from './ai/generators/testCaseGenerator.js';

const userStory = `
  As a user, I want to search for products
  so that I can find items to purchase.
`;

const tests = await testCaseGenerator.generateFromUserStory(userStory);
```

### Generate Test Data

```javascript
import testDataGenerator from './ai/generators/testDataGenerator.js';

// Generate email test data
const emails = await testDataGenerator.generateEmails(5);

// Generate user profiles
const users = await testDataGenerator.generateUserProfiles(3);
```

### Self-Healing Locators

```javascript
import { createSelfHealingLocator } from './ai/selfHealing/selfHealingLocator.js';

const selfHealing = createSelfHealingLocator(page);

// Will try alternatives if primary fails
const element = await selfHealing.findElement('#login-button', {
  alternativeLocators: ['button[type="submit"]', '.login-btn']
});
```

### AI Report Summary

```javascript
import reportGenerator from './ai/reporting/reportGenerator.js';

const summary = await reportGenerator.generateSummary(testResults);
```

## 📊 Reporting

### Playwright HTML Report
```bash
npm run test:report
```

### Allure Reports
```bash
npm run allure:generate
npm run allure:open
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for AI features | Yes (for AI) |
| `BASE_URL` | Application base URL | Yes |
| `TEST_USERNAME` | Test user email | Optional |
| `TEST_PASSWORD` | Test user password | Optional |
| `AI_MODEL` | OpenAI model (default: gpt-4.1) | Optional |

### Playwright Configuration

Edit `playwright.config.js` to customize:
- Test directory
- Timeout settings
- Browser configurations
- Screenshot/video settings
- Retry logic

## 🚀 CI/CD

GitHub Actions workflow is included (`.github/workflows/playwright.yml`):

- Runs on push to main/master/develop
- Runs on pull requests
- Daily scheduled runs
- Parallel browser testing
- Artifact uploads for reports

### Required Secrets

Configure these in your GitHub repository settings:
- `OPENAI_API_KEY`
- `BASE_URL`
- `TEST_USERNAME`
- `TEST_PASSWORD`

## 📝 Best Practices

1. **Use Page Object Model** - Keep locators and page methods organized
2. **Use Data-TestID** - Prefer `[data-testid="..."]` locators
3. **Leverage Self-Healing** - Add fallback locators for resilience
4. **Generate Test Data** - Use AI for comprehensive test coverage
5. **Review AI Output** - Always validate AI-generated content
6. **Keep Tests Independent** - Each test should be self-contained
7. **Use Meaningful Names** - Clear test and variable names

## 🔍 Troubleshooting

### Common Issues

1. **OpenAI API errors**: Verify API key is valid and has credits
2. **Locator timeouts**: Check if selectors are correct and element is visible
3. **CI failures**: Ensure all secrets are configured in GitHub

### Debug Mode

```bash
npx playwright test --debug
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Allure Reports](https://docs.qameta.io/allure/)

## 📄 License

ISC License
