/**
 * AI Test Data Generator
 * Generates various types of test data using AI
 */

import { aiHelper } from '../aiHelper.js';

class TestDataGenerator {
  /**
   * Generate email test data (valid and invalid)
   * @param {number} count - Number of emails to generate
   * @returns {Promise<object>} - Generated email data
   */
  async generateEmails(count = 5) {
    const prompt = `Generate ${count} valid and ${count} invalid email addresses for testing.
    Return as JSON:
    {
      "valid": ["email1", "email2", ...],
      "invalid": ["invalid1", "invalid2", ...],
      "edgeCases": ["edge1", "edge2", ...]
    }`;

    const response = await aiHelper.chat(
      'You are a test data expert. Generate realistic test data.',
      prompt
    );

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: response };
    } catch {
      return { raw: response };
    }
  }

  /**
   * Generate user registration data
   * @param {number} count - Number of user profiles to generate
   * @returns {Promise<object>} - Generated user data
   */
  async generateUserProfiles(count = 5) {
    const prompt = `Generate ${count} realistic user profiles for testing user registration.
    Include various scenarios:
    - Standard valid users
    - Users with special characters in names
    - International names
    - Edge cases (very long names, single letter names)
    
    Return as JSON array with structure:
    {
      "users": [
        {
          "firstName": "string",
          "lastName": "string",
          "email": "string",
          "password": "string",
          "phone": "string",
          "scenario": "description of what this tests"
        }
      ]
    }`;

    const response = await aiHelper.chat(
      'You are a test data expert generating realistic user profiles.',
      prompt
    );

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: response };
    } catch {
      return { raw: response };
    }
  }

  /**
   * Generate credit card test data
   * @returns {Promise<object>} - Test credit card numbers
   */
  async generateCreditCards() {
    const prompt = `Generate test credit card data for payment testing.
    Use standard test card numbers (like Stripe test cards).
    Include:
    - Valid cards (Visa, Mastercard, Amex)
    - Declined cards
    - Expired cards
    - Invalid format cards
    
    Return as JSON:
    {
      "valid": [{ "type": "visa", "number": "...", "cvv": "...", "expiry": "..." }],
      "declined": [...],
      "expired": [...],
      "invalid": [...]
    }`;

    const response = await aiHelper.chat(
      'You are a test data expert. Use standard test card numbers.',
      prompt
    );

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: response };
    } catch {
      return { raw: response };
    }
  }

  /**
   * Generate custom test data based on requirements
   * @param {string} requirements - Data requirements description
   * @returns {Promise<object>} - Generated data
   */
  async generateCustomData(requirements) {
    const response = await aiHelper.generateTestData(requirements);
    
    try {
      const jsonMatch = response.match(/[\[\{][\s\S]*[\]\}]/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: response };
    } catch {
      return { raw: response };
    }
  }

  /**
   * Generate boundary value data for a field
   * @param {object} fieldSpec - Field specification
   * @returns {Promise<object>} - Boundary test data
   */
  async generateBoundaryData(fieldSpec) {
    const prompt = `Generate boundary value test data for this field:
    ${JSON.stringify(fieldSpec)}
    
    Include:
    - Minimum valid value
    - Maximum valid value
    - Just below minimum
    - Just above maximum
    - Empty/null values
    - Typical values
    
    Return as JSON:
    {
      "valid": [...],
      "invalid": [...],
      "boundary": {
        "min": ...,
        "max": ...,
        "belowMin": ...,
        "aboveMax": ...
      }
    }`;

    const response = await aiHelper.chat(
      'You are a boundary testing expert.',
      prompt
    );

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: response };
    } catch {
      return { raw: response };
    }
  }
}

// CLI execution example
if (process.argv[1].includes('testDataGenerator')) {
  const generator = new TestDataGenerator();
  
  console.log('🤖 Generating test data...\n');
  
  generator.generateEmails(3)
    .then(data => {
      console.log('📧 Email Test Data:');
      console.log(JSON.stringify(data, null, 2));
    })
    .catch(err => console.error('Error:', err.message));
}

export { TestDataGenerator };
export default new TestDataGenerator();
