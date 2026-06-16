export class EnvironmentConfig {
  static getApiBaseUrl() {
    return Cypress.env('apiBaseUrl') || 'https://serverest.dev';
  }

  static getFrontendBaseUrl() {
    return Cypress.env('frontendBaseUrl') || Cypress.config('baseUrl') || 'https://front.serverest.dev';
  }

  static getDefaultPassword() {
    return Cypress.env('defaultPassword') || 'Teste@123456';
  }
}
