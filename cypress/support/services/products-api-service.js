import { ApiClient } from './api-client';

export class ProductsApiService {
  static createProduct(product, authorizationToken) {
    return ApiClient.post('/produtos', product, {
      headers: {
        Authorization: authorizationToken
      }
    });
  }

  static searchProductByName(productName) {
    return ApiClient.get('/produtos', {
      qs: { nome: productName }
    });
  }

  static deleteProductById(productId, authorizationToken, options = {}) {
    return ApiClient.delete(`/produtos/${productId}`, {
      failOnStatusCode: options.failOnStatusCode ?? false,
      headers: {
        Authorization: authorizationToken
      }
    });
  }
}
