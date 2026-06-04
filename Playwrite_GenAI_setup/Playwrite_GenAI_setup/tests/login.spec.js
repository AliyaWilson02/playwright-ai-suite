/**
 * Login Tests with Page Object Model
 * Using: https://the-internet.herokuapp.com/login
 */

import { test, expect } from '@playwright/test';

// Test credentials for the-internet.herokuapp.com
const VALID_USER = {
  username: 'tomsmith',
  password: 'SuperSecretPassword!'
};

test.describe('Login Feature Tests', () => {

  test('should display login page elements', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    
    // Verify page title
    await expect(page.locator('h2')).toHaveText('Login Page');
    
    // Verify form elements are visible
    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should login with valid credentials', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    
    // Enter credentials
    await page.locator('#username').fill(VALID_USER.username);
    await page.locator('#password').fill(VALID_USER.password);
    await page.locator('button[type="submit"]').click();
    
    // Verify successful login
    await expect(page).toHaveURL(/\/secure/);
    await expect(page.locator('.flash.success')).toContainText('You logged into a secure area!');
    await expect(page.locator('h2')).toHaveText('Secure Area');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    
    // Enter invalid credentials
    await page.locator('#username').fill('invaliduser');
    await page.locator('#password').fill('wrongpassword');
    await page.locator('button[type="submit"]').click();
    
    // Verify error message
    await expect(page.locator('.flash.error')).toBeVisible();
    await expect(page.locator('.flash.error')).toContainText('Your username is invalid!');
  });

  test('should show error for empty username', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    
    // Enter only password
    await page.locator('#password').fill('somepassword');
    await page.locator('button[type="submit"]').click();
    
    // Verify error message
    await expect(page.locator('.flash.error')).toBeVisible();
    await expect(page.locator('.flash.error')).toContainText('Your username is invalid!');
  });

  test('should show error for empty password', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    
    // Enter only username
    await page.locator('#username').fill(VALID_USER.username);
    await page.locator('button[type="submit"]').click();
    
    // Verify error message
    await expect(page.locator('.flash.error')).toBeVisible();
    await expect(page.locator('.flash.error')).toContainText('Your password is invalid!');
  });

  test('should logout successfully', async ({ page }) => {
    // Login first
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.locator('#username').fill(VALID_USER.username);
    await page.locator('#password').fill(VALID_USER.password);
    await page.locator('button[type="submit"]').click();
    
    // Verify logged in
    await expect(page).toHaveURL(/\/secure/);
    
    // Click logout
    await page.locator('a.button[href="/logout"]').click();
    
    // Verify logged out
    await expect(page).toHaveURL(/\/login/);
    await expect(page.locator('.flash.success')).toContainText('You logged out of the secure area!');
  });

});
