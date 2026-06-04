/**
 * AI Helper - Core OpenAI Integration
 * Provides base functionality for AI-powered test automation
 */

import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

class AIHelper {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.client = null;
    this.model = process.env.AI_MODEL || 'gpt-4.1';
    this.maxTokens = parseInt(process.env.AI_MAX_TOKENS) || 2000;
    this.temperature = parseFloat(process.env.AI_TEMPERATURE) || 0.7;
    
    // Only initialize OpenAI client if API key is available
    if (this.apiKey) {
      this.client = new OpenAI({
        apiKey: this.apiKey,
      });
    }
  }

  /**
   * Check if AI features are available
   * @returns {boolean}
   */
  isAvailable() {
    return !!this.client;
  }

  /**
   * Ensure client is initialized before making API calls
   */
  _ensureClient() {
    if (!this.client) {
      throw new Error('OpenAI API key not configured. Set OPENAI_API_KEY in your .env file to use AI features.');
    }
  }

  /**
   * Generic chat completion method
   * @param {string} systemPrompt - System role context
   * @param {string} userPrompt - User message/query
   * @returns {Promise<string>} - AI response
   */
  async chat(systemPrompt, userPrompt) {
    this._ensureClient();
    try {
      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        max_tokens: this.maxTokens,
        temperature: this.temperature,
      });
      return response.choices[0].message.content;
    } catch (error) {
      console.error('AI Helper Error:', error.message);
      throw error;
    }
  }

  /**
   * Generate test steps from a user story
   * @param {string} userStory - The user story to generate tests for
   * @returns {Promise<string>} - Generated test steps
   */
  async generateTestSteps(userStory) {
    const systemPrompt = `You are an expert QA automation engineer. 
    Generate detailed test steps for Playwright automation framework.
    Include:
    - Test case name
    - Preconditions
    - Step-by-step actions
    - Expected results
    - Edge cases to consider
    Format as structured JSON.`;
    
    return await this.chat(systemPrompt, userStory);
  }

  /**
   * Generate test data based on requirements
   * @param {string} dataRequirements - Description of data needed
   * @returns {Promise<string>} - Generated test data
   */
  async generateTestData(dataRequirements) {
    const systemPrompt = `You are a test data generation expert.
    Generate comprehensive test data including:
    - Valid data scenarios
    - Invalid data scenarios (boundary cases)
    - Edge cases
    Return data as valid JSON array.`;
    
    return await this.chat(systemPrompt, dataRequirements);
  }

  /**
   * Suggest alternative locators when one fails
   * @param {string} failedLocator - The locator that failed
   * @param {string} pageContext - HTML context or description
   * @returns {Promise<string>} - Alternative locator suggestions
   */
  async suggestAlternativeLocators(failedLocator, pageContext) {
    const systemPrompt = `You are an expert in Playwright locators.
    When given a failed locator and page context, suggest:
    - 3-5 alternative locators (CSS, XPath, text-based)
    - Prioritize stable locators (data-testid, role, label)
    - Explain why each suggestion is more robust
    Return as JSON with locators and explanations.`;
    
    const userPrompt = `Failed locator: ${failedLocator}\nPage context: ${pageContext}`;
    return await this.chat(systemPrompt, userPrompt);
  }

  /**
   * Analyze test failure and provide debugging suggestions
   * @param {string} errorLog - Error logs from failed test
   * @param {string} testCode - The test code that failed
   * @returns {Promise<string>} - Debugging suggestions
   */
  async analyzeFailure(errorLog, testCode) {
    const systemPrompt = `You are an expert Playwright test debugger.
    Analyze the failure and provide:
    - Root cause analysis
    - Specific fix suggestions
    - Code corrections if applicable
    - Prevention strategies
    Be concise and actionable.`;
    
    const userPrompt = `Error Log:\n${errorLog}\n\nTest Code:\n${testCode}`;
    return await this.chat(systemPrompt, userPrompt);
  }

  /**
   * Generate human-readable summary of test results
   * @param {object} testResults - Test execution results
   * @returns {Promise<string>} - Summary report
   */
  async generateReportSummary(testResults) {
    const systemPrompt = `You are a QA reporting specialist.
    Create an executive summary that includes:
    - Overall pass/fail statistics
    - Key findings and patterns
    - Critical failures highlighted
    - Recommendations for next steps
    Make it suitable for stakeholders.`;
    
    return await this.chat(systemPrompt, JSON.stringify(testResults));
  }
}

// Export singleton instance
export const aiHelper = new AIHelper();
export default AIHelper;
