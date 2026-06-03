/**
 * Base Page Object
 * Provides common functionality for all page objects
 */

import { createSelfHealingLocator } from '../ai/selfHealing/selfHealingLocator.js';

export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.selfHealing = createSelfHealingLocator(page);
  }

  /**
   * Navigate to a specific URL
   * @param {string} path - URL path (will be appended to baseURL)
   */
  async navigate(path = '/') {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  /**
   * Wait for page to fully load
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get page title
   * @returns {Promise<string>}
   */
  async getTitle() {
    return await this.page.title();
  }

  /**
   * Get current URL
   * @returns {string}
   */
  getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Take screenshot
   * @param {string} name - Screenshot name
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Wait for element and click with retry
   * @param {string} selector - Element selector
   * @param {object} options - Click options
   */
  async safeClick(selector, options = {}) {
    const element = await this.selfHealing.findElement(selector, { timeout: 10000 });
    await element.click(options);
  }

  /**
   * Wait for element and fill with retry
   * @param {string} selector - Element selector
   * @param {string} value - Value to fill
   */
  async safeFill(selector, value) {
    const element = await this.selfHealing.findElement(selector, { timeout: 10000 });
    await element.fill(value);
  }

  /**
   * Get text content of element
   * @param {string} selector - Element selector
   * @returns {Promise<string>}
   */
  async getText(selector) {
    const element = await this.selfHealing.findElement(selector, { timeout: 10000 });
    return await element.textContent();
  }

  /**
   * Check if element is visible
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>}
   */
  async isVisible(selector) {
    try {
      await this.page.locator(selector).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait for element to be visible
   * @param {string} selector - Element selector
   * @param {number} timeout - Wait timeout
   */
  async waitForElement(selector, timeout = 10000) {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Press keyboard key
   * @param {string} key - Key to press
   */
  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  /**
   * Accept browser dialog
   */
  async acceptDialog() {
    this.page.on('dialog', dialog => dialog.accept());
  }

  /**
   * Dismiss browser dialog
   */
  async dismissDialog() {
    this.page.on('dialog', dialog => dialog.dismiss());
  }
}

export default BasePage;
