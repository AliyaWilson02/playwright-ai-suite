/**
 * Login Page Object
 * Handles all login page interactions
 */

import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  // Locators - Using resilient locator strategy
  locators = {
    emailInput: {
      primary: '[data-testid="email-input"]',
      fallbacks: [
        '#email',
        'input[type="email"]',
        'input[name="email"]',
        '[placeholder*="email" i]'
      ]
    },
    passwordInput: {
      primary: '[data-testid="password-input"]',
      fallbacks: [
        '#password',
        'input[type="password"]',
        'input[name="password"]',
        '[placeholder*="password" i]'
      ]
    },
    loginButton: {
      primary: '[data-testid="login-button"]',
      fallbacks: [
        'button[type="submit"]',
        'button:has-text("Login")',
        'button:has-text("Sign in")',
        '#login-btn'
      ]
    },
    errorMessage: {
      primary: '[data-testid="error-message"]',
      fallbacks: [
        '.error-message',
        '.alert-danger',
        '[role="alert"]',
        '.error'
      ]
    },
    rememberMeCheckbox: {
      primary: '[data-testid="remember-me"]',
      fallbacks: [
        '#remember-me',
        'input[name="remember"]',
        '[type="checkbox"]'
      ]
    },
    forgotPasswordLink: {
      primary: '[data-testid="forgot-password"]',
      fallbacks: [
        'a:has-text("Forgot")',
        '.forgot-password',
        'a[href*="forgot"]'
      ]
    }
  };

  /**
   * Navigate to login page
   */
  async goto() {
    await this.navigate('/login');
  }

  /**
   * Enter email address
   * @param {string} email - Email to enter
   */
  async enterEmail(email) {
    const loc = this.locators.emailInput;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.fill(email);
  }

  /**
   * Enter password
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    const loc = this.locators.passwordInput;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.fill(password);
  }

  /**
   * Click login button
   */
  async clickLogin() {
    const loc = this.locators.loginButton;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.click();
  }

  /**
   * Complete login action
   * @param {string} email - User email
   * @param {string} password - User password
   */
  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Get error message text
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    const loc = this.locators.errorMessage;
    try {
      const element = await this.selfHealing.findElement(loc.primary, {
        alternativeLocators: loc.fallbacks,
        timeout: 5000
      });
      return await element.textContent();
    } catch {
      return '';
    }
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>}
   */
  async isErrorDisplayed() {
    const errorText = await this.getErrorMessage();
    return errorText.length > 0;
  }

  /**
   * Check remember me checkbox
   */
  async checkRememberMe() {
    const loc = this.locators.rememberMeCheckbox;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.check();
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    const loc = this.locators.forgotPasswordLink;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.click();
  }

  /**
   * Get healing report for this page
   * @returns {Array}
   */
  getHealingReport() {
    return this.selfHealing.getHealingReport();
  }
}

export default LoginPage;
