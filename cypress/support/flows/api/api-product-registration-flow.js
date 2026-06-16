import { ApiResponseAssertions } from '../../assertions/api-response-assertions';
import { ScenarioDataContext } from '../../context/scenario-data-context';
import { ProductFactory } from '../../factories/product-factory';
import { UserFactory } from '../../factories/user-factory';
import { AuthApiService } from '../../services/auth-api-service';
import { ProductsApiService } from '../../services/products-api-service';
import { UsersApiService } from '../../services/users-api-service';

export class ApiProductRegistrationFlow {
  static createAuthenticatedAdminUser() {
    const user = UserFactory.createAdminUser();

    return UsersApiService.createUser(user)
      .then((userResponse) => {
        ApiResponseAssertions.shouldHaveStatus(userResponse, 201);
        ScenarioDataContext.set('createdUserId', userResponse.body._id);
        ScenarioDataContext.set('createdUser', user);

        return AuthApiService.login(user.email, user.password);
      })
      .then((loginResponse) => {
        ApiResponseAssertions.shouldHaveStatus(loginResponse, 200);
        ScenarioDataContext.set('authorizationToken', loginResponse.body.authorization);
      });
  }

  static createProductByApi() {
    const product = ProductFactory.createProduct();
    const authorizationToken = ScenarioDataContext.get('authorizationToken');

    ScenarioDataContext.set('productPayload', product);

    return ProductsApiService.createProduct(product, authorizationToken).then((response) => {
      ScenarioDataContext.set('createdProductId', response.body._id);
      return response;
    });
  }

  static validateProductCreatedSuccessfully() {
    const response = ScenarioDataContext.get('lastApiResponse');

    ApiResponseAssertions.shouldHaveStatus(response, 201);
    ApiResponseAssertions.shouldHaveMessage(response, 'Cadastro realizado com sucesso');
    ApiResponseAssertions.shouldHaveProperty(response, '_id');
  }
}
