import { ApiResponseAssertions } from '../../assertions/api-response-assertions';
import { FrontendAssertions } from '../../assertions/frontend-assertions';
import { ScenarioDataContext } from '../../context/scenario-data-context';
import { ProductFactory } from '../../factories/product-factory';
import { UserFactory } from '../../factories/user-factory';
import { AuthApiService } from '../../services/auth-api-service';
import { ProductsApiService } from '../../services/products-api-service';
import { UsersApiService } from '../../services/users-api-service';
import { AdminHomePage } from '../../pages/admin-home-page';
import { LoginPage } from '../../pages/login-page';
import { ProductRegistrationPage } from '../../pages/product-registration-page';

export class AdminProductRegistrationFlow {
  static createAdminUserAndLoginByFrontend() {
    const adminUser = UserFactory.createAdminUser();

    return UsersApiService.createUser(adminUser)
      .then((response) => {
        ApiResponseAssertions.shouldHaveStatus(response, 201);
        ScenarioDataContext.set('createdUserId', response.body._id);
        ScenarioDataContext.set('createdUser', adminUser);

        return AuthApiService.login(adminUser.email, adminUser.password);
      })
      .then((loginResponse) => {
        ApiResponseAssertions.shouldHaveStatus(loginResponse, 200);
        ScenarioDataContext.set('authorizationToken', loginResponse.body.authorization);
        LoginPage.loginWithCredentials(adminUser.email, adminUser.password);
        FrontendAssertions.shouldHaveUrlContaining('/admin/home');
      });
  }

  static registerProductByFrontend() {
    const product = ProductFactory.createProduct();
    ScenarioDataContext.set('productPayload', product);

    AdminHomePage.goToProductRegistration();
    ProductRegistrationPage.registerProduct(product);
  }

  static validateProductInAdministrativeList() {
    const product = ScenarioDataContext.get('productPayload');

    FrontendAssertions.shouldHaveUrlContaining('/admin/listarprodutos');
    FrontendAssertions.shouldDisplayText(product.nome);
    FrontendAssertions.shouldRegisterEvidence('frontend-cadastro-produto-administrador-sucesso');

    return ProductsApiService.searchProductByName(product.nome).then((response) => {
      const productFound = response.body.produtos?.[0];

      if (productFound?._id) {
        ScenarioDataContext.set('createdProductId', productFound._id);
      }
    });
  }
}
