import { ApiClient } from './api-client';

export class AuthApiService {
  static login(email, password) {
    return ApiClient.post('/login', {
      email,
      password
    });
  }
}
