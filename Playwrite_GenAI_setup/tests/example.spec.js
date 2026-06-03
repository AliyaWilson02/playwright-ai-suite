/**
 * Example Test - Basic Playwright Test
 * Demonstrates basic test structure and assertions
 * Using: https://the-internet.herokuapp.com (popular testing playground)
 */

import { test, expect } from '@playwright/test';

test.describe('Example Tests - Basic', () => {
  
  test('should navigate to the-internet and verify title', async ({ page }) => {
    // Navigate to the page
    await page.goto('https://the-internet.herokuapp.com');
    
    // Verify the title
    await expect(page).toHaveTitle(/The Internet/);
  });

  test('should verify page content', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');
    
    // Check heading is visible
    const heading = page.locator('h1.heading');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Welcome to the-internet');
    
    // Check subheading exists
    const subheading = page.locator('h2');
    await expect(subheading).toContainText('Available Examples');
  });

  test('should verify links are present', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');
    
    // Check that multiple example links exist
    const links = page.locator('#content ul li a');
    await expect(links).not.toHaveCount(0);
    
    // Verify at least some expected links
    await expect(page.locator('a:has-text("Form Authentication")')).toBeVisible();
    await expect(page.locator('a:has-text("Checkboxes")')).toBeVisible();
  });

  test('should take screenshot on test', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');
    
    // Take a screenshot
    await page.screenshot({ path: 'test-results/homepage-screenshot.png' });
    
    // Verify page loaded
    await expect(page).toHaveURL(/the-internet\.herokuapp\.com/);
  });

});

test.describe('Example Tests - Navigation', () => {
  
  test('should handle page navigation to login', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');
    
    // Click on Form Authentication link
    await page.locator('a:has-text("Form Authentication")').click();
    
    // Verify navigation to login page
    await expect(page).toHaveURL(/\/login/);
    await expect(page.locator('h2')).toHaveText('Login Page');
  });

  test('should navigate to checkboxes page', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com');
    
    // Click on Checkboxes link
    await page.locator('a:has-text("Checkboxes")').click();
    
    // Verify navigation
    await expect(page).toHaveURL(/\/checkboxes/);
    
    // Interact with checkboxes
    const checkboxes = page.locator('input[type="checkbox"]');
    await expect(checkboxes).toHaveCount(2);
  });

});
