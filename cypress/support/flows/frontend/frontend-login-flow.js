import { ApiResponseAssertions } from '../../assertions/api-response-assertions';
import { FrontendAssertions } from '../../assertions/frontend-assertions';
import { ScenarioDataContext } from '../../context/scenario-data-context';
import { UserFactory } from '../../factories/user-factory';
import { UsersApiService } from '../../services/users-api-service';
import { LoginPage } from '../../pages/login-page';

export class FrontendLoginFlow {
  static createAdminUserByApi() {
    const adminUser = UserFactory.createAdminUser();

    return UsersApiService.createUser(adminUser).then((response) => {
      ApiResponseAssertions.shouldHaveStatus(response, 201);
      ScenarioDataContext.set('createdUserId', response.body._id);
      ScenarioDataContext.set('createdUser', adminUser);
    });
  }

  static loginWithCreatedAdminUser() {
    const adminUser = ScenarioDataContext.get('createdUser');
    LoginPage.loginWithCredentials(adminUser.email, adminUser.password);
  }

  static validateAdminHome() {
    FrontendAssertions.shouldHaveUrlContaining('/admin/home');
    FrontendAssertions.shouldRegisterEvidence('frontend-login-administrador-sucesso');
  }
}
