/**
 * Self-Healing Locator Utility
 * Automatically suggests alternative locators when elements fail to be found
 */

import { aiHelper } from '../aiHelper.js';

class SelfHealingLocator {
  constructor(page) {
    this.page = page;
    this.locatorHistory = new Map();
    this.healingAttempts = 3;
  }

  /**
   * Find element with self-healing capability
   * @param {string} primaryLocator - Primary locator to try
   * @param {object} options - Additional options
   * @returns {Promise<Locator>} - Found element locator
   */
  async findElement(primaryLocator, options = {}) {
    const { timeout = 5000, alternativeLocators = [] } = options;

    // Try primary locator first
    try {
      const element = this.page.locator(primaryLocator);
      await element.waitFor({ state: 'visible', timeout });
      this.locatorHistory.set(primaryLocator, { success: true, lastUsed: new Date() });
      return element;
    } catch (error) {
      console.log(`⚠️ Primary locator failed: ${primaryLocator}`);
    }

    // Try alternative locators
    for (const altLocator of alternativeLocators) {
      try {
        const element = this.page.locator(altLocator);
        await element.waitFor({ state: 'visible', timeout: timeout / 2 });
        console.log(`✅ Alternative locator worked: ${altLocator}`);
        this.recordHealing(primaryLocator, altLocator);
        return element;
      } catch {
        continue;
      }
    }

    // Use AI to suggest new locators
    return await this.aiHeal(primaryLocator, timeout);
  }

  /**
   * Use AI to suggest and try alternative locators
   * @param {string} failedLocator - The locator that failed
   * @param {number} timeout - Wait timeout
   * @returns {Promise<Locator>} - Found element or throws
   */
  async aiHeal(failedLocator, timeout) {
    console.log('🤖 Attempting AI-based locator healing...');

    // Get page context
    let pageContext = '';
    try {
      pageContext = await this.page.content();
      // Truncate to avoid token limits
      pageContext = pageContext.substring(0, 5000);
    } catch {
      pageContext = 'Unable to retrieve page content';
    }

    // Get AI suggestions
    const suggestions = await aiHelper.suggestAlternativeLocators(failedLocator, pageContext);
    
    let suggestedLocators = [];
    try {
      const parsed = JSON.parse(suggestions);
      suggestedLocators = parsed.locators || parsed.suggestions || [];
    } catch {
      // Try to extract locators from raw text
      const locatorPatterns = suggestions.match(/(['"`])([^'"`]+)\1/g) || [];
      suggestedLocators = locatorPatterns.map(l => l.replace(/['"`]/g, ''));
    }

    console.log('🔍 AI suggested locators:', suggestedLocators);

    // Try each suggested locator
    for (const locator of suggestedLocators.slice(0, this.healingAttempts)) {
      try {
        const element = this.page.locator(locator);
        await element.waitFor({ state: 'visible', timeout: timeout / 3 });
        console.log(`✅ AI-suggested locator worked: ${locator}`);
        this.recordHealing(failedLocator, locator);
        return element;
      } catch {
        continue;
      }
    }

    throw new Error(`Self-healing failed for locator: ${failedLocator}`);
  }

  /**
   * Record healing event for reporting
   * @param {string} original - Original locator
   * @param {string} healed - Successful alternative
   */
  recordHealing(original, healed) {
    const record = {
      original,
      healed,
      timestamp: new Date().toISOString(),
      page: this.page.url()
    };

    if (!this.locatorHistory.has('healingEvents')) {
      this.locatorHistory.set('healingEvents', []);
    }
    this.locatorHistory.get('healingEvents').push(record);

    console.log(`📝 Recorded healing: ${original} → ${healed}`);
  }

  /**
   * Get healing report
   * @returns {Array} - Healing events
   */
  getHealingReport() {
    return this.locatorHistory.get('healingEvents') || [];
  }

  /**
   * Create a resilient locator wrapper
   * @param {string} primary - Primary locator
   * @param {Array} fallbacks - Fallback locators
   * @returns {object} - Locator wrapper
   */
  resilientLocator(primary, fallbacks = []) {
    return {
      primary,
      fallbacks,
      find: async (timeout) => this.findElement(primary, { 
        timeout, 
        alternativeLocators: fallbacks 
      })
    };
  }
}

/**
 * Create self-healing locator instance for a page
 * @param {Page} page - Playwright page object
 * @returns {SelfHealingLocator} - Self-healing instance
 */
export function createSelfHealingLocator(page) {
  return new SelfHealingLocator(page);
}

export { SelfHealingLocator };
export default SelfHealingLocator;
