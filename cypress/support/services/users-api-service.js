import { ApiClient } from './api-client';

export class UsersApiService {
  static createUser(user) {
    return ApiClient.post('/usuarios', user);
  }

  static searchUserByEmail(email) {
    return ApiClient.get('/usuarios', {
      qs: { email }
    });
  }

  static deleteUserById(userId, options = {}) {
    return ApiClient.delete(`/usuarios/${userId}`, {
      failOnStatusCode: options.failOnStatusCode ?? false
    });
  }
}
