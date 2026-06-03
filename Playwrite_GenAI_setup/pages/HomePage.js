/**
 * Home/Dashboard Page Object
 * Handles home page and dashboard interactions
 */

import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  // Locators
  locators = {
    welcomeMessage: {
      primary: '[data-testid="welcome-message"]',
      fallbacks: [
        '.welcome-message',
        'h1:has-text("Welcome")',
        '.dashboard-header'
      ]
    },
    userMenu: {
      primary: '[data-testid="user-menu"]',
      fallbacks: [
        '.user-menu',
        '.profile-dropdown',
        '[aria-label="User menu"]'
      ]
    },
    logoutButton: {
      primary: '[data-testid="logout-button"]',
      fallbacks: [
        'button:has-text("Logout")',
        'a:has-text("Sign out")',
        '#logout'
      ]
    },
    navigationMenu: {
      primary: '[data-testid="nav-menu"]',
      fallbacks: [
        'nav',
        '.navigation',
        '.main-menu'
      ]
    },
    searchInput: {
      primary: '[data-testid="search-input"]',
      fallbacks: [
        'input[type="search"]',
        '.search-input',
        '[placeholder*="Search"]'
      ]
    }
  };

  /**
   * Navigate to home page
   */
  async goto() {
    await this.navigate('/');
  }

  /**
   * Get welcome message text
   * @returns {Promise<string>}
   */
  async getWelcomeMessage() {
    const loc = this.locators.welcomeMessage;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    return await element.textContent();
  }

  /**
   * Check if user is logged in
   * @returns {Promise<boolean>}
   */
  async isLoggedIn() {
    try {
      const loc = this.locators.userMenu;
      await this.selfHealing.findElement(loc.primary, {
        alternativeLocators: loc.fallbacks,
        timeout: 5000
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Click user menu
   */
  async openUserMenu() {
    const loc = this.locators.userMenu;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.click();
  }

  /**
   * Logout from application
   */
  async logout() {
    await this.openUserMenu();
    const loc = this.locators.logoutButton;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.click();
  }

  /**
   * Search for something
   * @param {string} query - Search query
   */
  async search(query) {
    const loc = this.locators.searchInput;
    const element = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await element.fill(query);
    await this.pressKey('Enter');
  }

  /**
   * Navigate to a menu item
   * @param {string} menuItem - Menu item text
   */
  async navigateToMenuItem(menuItem) {
    const loc = this.locators.navigationMenu;
    const nav = await this.selfHealing.findElement(loc.primary, {
      alternativeLocators: loc.fallbacks
    });
    await nav.locator(`text=${menuItem}`).click();
  }
}

export default HomePage;
