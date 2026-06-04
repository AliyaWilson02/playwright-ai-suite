/**
 * Test Utilities
 * Common helper functions for tests
 */

import fs from 'fs/promises';
import path from 'path';

/**
 * Wait for specified milliseconds
 * @param {number} ms - Milliseconds to wait
 */
export async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate random string
 * @param {number} length - Length of string
 * @returns {string}
 */
export function randomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

/**
 * Generate random email
 * @returns {string}
 */
export function randomEmail() {
  return `test_${randomString(8)}@example.com`;
}

/**
 * Load test data from JSON file
 * @param {string} filename - JSON file name (without path)
 * @returns {Promise<object>}
 */
export async function loadTestData(filename) {
  const filepath = path.join(process.cwd(), 'test-data', filename);
  const content = await fs.readFile(filepath, 'utf-8');
  return JSON.parse(content);
}

/**
 * Retry function with exponential backoff
 * @param {Function} fn - Function to retry
 * @param {number} maxRetries - Maximum retry attempts
 * @param {number} delay - Initial delay in ms
 */
export async function retry(fn, maxRetries = 3, delay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await sleep(delay * Math.pow(2, i));
    }
  }
}

/**
 * Format date to string
 * @param {Date} date - Date object
 * @param {string} format - Date format
 * @returns {string}
 */
export function formatDate(date = new Date(), format = 'YYYY-MM-DD') {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day);
}

/**
 * Get environment variable with default
 * @param {string} key - Environment variable key
 * @param {string} defaultValue - Default value if not found
 * @returns {string}
 */
export function getEnv(key, defaultValue = '') {
  return process.env[key] || defaultValue;
}

/**
 * Create directory if it doesn't exist
 * @param {string} dirPath - Directory path
 */
export async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

/**
 * Save test artifact
 * @param {string} filename - Artifact filename
 * @param {string|Buffer} content - File content
 * @param {string} subdir - Subdirectory (default: artifacts)
 */
export async function saveArtifact(filename, content, subdir = 'artifacts') {
  const artifactDir = path.join(process.cwd(), 'test-results', subdir);
  await ensureDir(artifactDir);
  await fs.writeFile(path.join(artifactDir, filename), content);
}
