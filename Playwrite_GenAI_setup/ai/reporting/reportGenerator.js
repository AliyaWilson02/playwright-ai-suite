/**
 * AI Report Generator
 * Generates human-readable summaries of test execution results
 */

import { aiHelper } from '../aiHelper.js';
import fs from 'fs/promises';
import path from 'path';

class ReportGenerator {
  /**
   * Generate summary from Playwright JSON report
   * @param {string} reportPath - Path to playwright report JSON
   * @returns {Promise<string>} - Executive summary
   */
  async generateFromPlaywrightReport(reportPath) {
    try {
      const reportContent = await fs.readFile(reportPath, 'utf-8');
      const report = JSON.parse(reportContent);
      
      return await this.generateSummary(report);
    } catch (error) {
      console.error('Error reading report:', error.message);
      throw error;
    }
  }

  /**
   * Generate summary from test results object
   * @param {object} testResults - Test results data
   * @returns {Promise<string>} - Executive summary
   */
  async generateSummary(testResults) {
    // Extract key metrics
    const metrics = this.extractMetrics(testResults);
    
    const prompt = `Generate an executive summary for these test results:
    
    ${JSON.stringify(metrics, null, 2)}
    
    Include:
    1. Overall health status (🟢 Green/🟡 Yellow/🔴 Red)
    2. Key statistics in bullet points
    3. Critical failures that need immediate attention
    4. Patterns or trends observed
    5. Recommended actions
    
    Keep it concise and suitable for stakeholders.`;

    return await aiHelper.chat(
      'You are a QA reporting specialist creating stakeholder-friendly reports.',
      prompt
    );
  }

  /**
   * Extract key metrics from test results
   * @param {object} results - Raw test results
   * @returns {object} - Extracted metrics
   */
  extractMetrics(results) {
    // Handle different result formats
    if (Array.isArray(results)) {
      const passed = results.filter(t => t.status === 'passed').length;
      const failed = results.filter(t => t.status === 'failed').length;
      const skipped = results.filter(t => t.status === 'skipped').length;
      
      return {
        total: results.length,
        passed,
        failed,
        skipped,
        passRate: `${((passed / results.length) * 100).toFixed(1)}%`,
        failures: results.filter(t => t.status === 'failed').map(t => ({
          name: t.name || t.title,
          error: t.error?.message || t.errors?.[0]?.message || 'Unknown error'
        }))
      };
    }

    // Handle Playwright-style report
    if (results.suites) {
      const allTests = this.flattenTests(results.suites);
      return this.extractMetrics(allTests);
    }

    return results;
  }

  /**
   * Flatten nested test suites
   * @param {Array} suites - Test suites
   * @returns {Array} - Flat test array
   */
  flattenTests(suites) {
    const tests = [];
    
    const traverse = (suite) => {
      if (suite.specs) {
        tests.push(...suite.specs);
      }
      if (suite.suites) {
        suite.suites.forEach(traverse);
      }
    };

    suites.forEach(traverse);
    return tests;
  }

  /**
   * Generate failure analysis report
   * @param {Array} failures - Array of failed tests
   * @returns {Promise<string>} - Failure analysis
   */
  async analyzeFailures(failures) {
    if (!failures || failures.length === 0) {
      return '✅ No failures to analyze!';
    }

    const prompt = `Analyze these test failures and identify:
    1. Common patterns or root causes
    2. Priority ranking by severity
    3. Suggested fixes for each category
    
    Failures:
    ${JSON.stringify(failures, null, 2)}`;

    return await aiHelper.chat(
      'You are a test failure analyst. Identify patterns and suggest fixes.',
      prompt
    );
  }

  /**
   * Generate and save HTML summary report
   * @param {object} testResults - Test results
   * @param {string} outputPath - Output file path
   */
  async generateHtmlReport(testResults, outputPath = './reports/ai-summary.html') {
    const summary = await this.generateSummary(testResults);
    const metrics = this.extractMetrics(testResults);
    
    const html = `
<!DOCTYPE html>
<html>
<head>
  <title>AI Test Summary Report</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px; }
    .metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 20px 0; }
    .metric { background: #f5f5f5; padding: 15px; border-radius: 8px; text-align: center; }
    .metric-value { font-size: 2em; font-weight: bold; }
    .passed { color: #22c55e; }
    .failed { color: #ef4444; }
    .summary { background: #f8f9fa; padding: 20px; border-radius: 8px; white-space: pre-wrap; }
    .timestamp { color: #666; font-size: 0.9em; }
  </style>
</head>
<body>
  <div class="header">
    <h1>🤖 AI-Generated Test Summary</h1>
    <p class="timestamp">Generated: ${new Date().toISOString()}</p>
  </div>
  
  <div class="metrics">
    <div class="metric">
      <div class="metric-value">${metrics.total || 0}</div>
      <div>Total Tests</div>
    </div>
    <div class="metric">
      <div class="metric-value passed">${metrics.passed || 0}</div>
      <div>Passed</div>
    </div>
    <div class="metric">
      <div class="metric-value failed">${metrics.failed || 0}</div>
      <div>Failed</div>
    </div>
    <div class="metric">
      <div class="metric-value">${metrics.passRate || '0%'}</div>
      <div>Pass Rate</div>
    </div>
  </div>
  
  <h2>📊 Executive Summary</h2>
  <div class="summary">${summary}</div>
</body>
</html>`;

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html);
    console.log(`✅ Report generated: ${outputPath}`);
  }
}

export { ReportGenerator };
export default new ReportGenerator();
