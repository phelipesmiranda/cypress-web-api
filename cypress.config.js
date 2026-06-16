const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');

const frontendBaseUrl = process.env.CYPRESS_FRONTEND_BASE_URL || 'https://front.serverest.dev';
const apiBaseUrl = process.env.CYPRESS_API_BASE_URL || 'https://serverest.dev';

module.exports = defineConfig({
  projectId: undefined,
  video: true,
  screenshotOnRunFailure: true,
  trashAssetsBeforeRuns: false,
  screenshotsFolder: 'cypress/screenshots',
  videosFolder: 'cypress/videos',
  downloadsFolder: 'cypress/downloads',
  defaultCommandTimeout: 10000,
  requestTimeout: 15000,
  responseTimeout: 30000,
  pageLoadTimeout: 60000,
  viewportWidth: 1366,
  viewportHeight: 768,
  env: {
    apiBaseUrl,
    frontendBaseUrl,
    defaultPassword: process.env.CYPRESS_DEFAULT_PASSWORD || 'Teste@123456'
  },
  e2e: {
    baseUrl: frontendBaseUrl,
    specPattern: 'cypress/e2e/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents: async (on, config) => {
      await addCucumberPreprocessorPlugin(on, config);

      on('file:preprocessor', createBundler({
        plugins: [createEsbuildPlugin(config)]
      }));


      return config;
    }
  }
});
