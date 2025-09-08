// @ts-check
const { defineConfig } = require('@playwright/test');
const dotenv = require('dotenv');
const fs = require('fs');

/**
 * Load environment variables from the appropriate .env file
 */
function loadEnvironment() {
    const env = process.env.NODE_ENV || 'dev';
    const envFile = `.env.${env}`;

    if (!fs.existsSync(envFile)) {
        throw new Error(`Environment file ${envFile} not found`);
    }

    dotenv.config({ path: envFile });
    console.log(`Loaded environment: ${env}`);
    return env;
}

/**
 * Validate that all required environment variables are present
 */
function validateEnvironment() {
    const requiredVars = ['USERNAME', 'PASSWORD', 'BASE_URL'];
    const missing = requiredVars.filter(varName => !process.env[varName]);

    if (missing.length > 0) {
        throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
}

// Initialize environment
loadEnvironment();
validateEnvironment();

// Export Playwright configuration
module.exports = defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',

    use: {
        baseURL: process.env.BASE_URL,
        browserName: 'chromium',
        headless: false,
        trace: 'on-first-retry',
    },
});