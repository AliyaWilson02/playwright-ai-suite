/**
 * API Helper Utilities
 * Common functions for API testing
 */

export class APIHelper {
  /**
   * @param {import('@playwright/test').APIRequestContext} request - Playwright API context
   */
  constructor(request) {
    this.request = request;
    this.baseUrl = process.env.API_BASE_URL || 'https://api.example.com';
  }

  /**
   * Make GET request
   * @param {string} endpoint - API endpoint
   * @param {object} options - Request options
   * @returns {Promise<object>}
   */
  async get(endpoint, options = {}) {
    const response = await this.request.get(`${this.baseUrl}${endpoint}`, options);
    return this.parseResponse(response);
  }

  /**
   * Make POST request
   * @param {string} endpoint - API endpoint
   * @param {object} data - Request body
   * @param {object} options - Request options
   * @returns {Promise<object>}
   */
  async post(endpoint, data, options = {}) {
    const response = await this.request.post(`${this.baseUrl}${endpoint}`, {
      data,
      ...options
    });
    return this.parseResponse(response);
  }

  /**
   * Make PUT request
   * @param {string} endpoint - API endpoint
   * @param {object} data - Request body
   * @param {object} options - Request options
   * @returns {Promise<object>}
   */
  async put(endpoint, data, options = {}) {
    const response = await this.request.put(`${this.baseUrl}${endpoint}`, {
      data,
      ...options
    });
    return this.parseResponse(response);
  }

  /**
   * Make DELETE request
   * @param {string} endpoint - API endpoint
   * @param {object} options - Request options
   * @returns {Promise<object>}
   */
  async delete(endpoint, options = {}) {
    const response = await this.request.delete(`${this.baseUrl}${endpoint}`, options);
    return this.parseResponse(response);
  }

  /**
   * Parse API response
   * @param {Response} response - Fetch response
   * @returns {Promise<object>}
   */
  async parseResponse(response) {
    const status = response.status();
    let body;
    
    try {
      body = await response.json();
    } catch {
      body = await response.text();
    }

    return {
      status,
      body,
      ok: response.ok(),
      headers: response.headers()
    };
  }

  /**
   * Set authorization header
   * @param {string} token - Auth token
   */
  setAuthToken(token) {
    this.authToken = token;
  }

  /**
   * Get authenticated request options
   * @returns {object}
   */
  getAuthHeaders() {
    return this.authToken ? {
      headers: {
        'Authorization': `Bearer ${this.authToken}`
      }
    } : {};
  }
}

export default APIHelper;
