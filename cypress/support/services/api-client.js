import { EnvironmentConfig } from '../config/environment';
import { ScenarioDataContext } from '../context/scenario-data-context';

export class ApiClient {
  static request(method, endpoint, options = {}) {
    const apiBaseUrl = EnvironmentConfig.getApiBaseUrl();
    const requestOptions = {
      method,
      url: `${apiBaseUrl}${endpoint}`,
      failOnStatusCode: options.failOnStatusCode ?? false,
      headers: options.headers || {},
      body: options.body,
      qs: options.qs
    };

    return cy.request(requestOptions).then((response) => {
      ScenarioDataContext.set('lastApiResponse', response);
      return response;
    });
  }

  static get(endpoint, options = {}) {
    return this.request('GET', endpoint, options);
  }

  static post(endpoint, body, options = {}) {
    return this.request('POST', endpoint, { ...options, body });
  }

  static delete(endpoint, options = {}) {
    return this.request('DELETE', endpoint, options);
  }
}
