import { ApiResponseAssertions } from '../../assertions/api-response-assertions';
import { ScenarioDataContext } from '../../context/scenario-data-context';
import { UserFactory } from '../../factories/user-factory';
import { AuthApiService } from '../../services/auth-api-service';
import { UsersApiService } from '../../services/users-api-service';

export class ApiAuthenticationFlow {
  static createAdminUserForAuthentication() {
    const user = UserFactory.createAdminUser();

    return UsersApiService.createUser(user).then((response) => {
      ApiResponseAssertions.shouldHaveStatus(response, 201);
      ScenarioDataContext.set('createdUserId', response.body._id);
      ScenarioDataContext.set('createdUser', user);
    });
  }

  static authenticateCreatedUser() {
    const user = ScenarioDataContext.get('createdUser');

    return AuthApiService.login(user.email, user.password).then((response) => {
      ScenarioDataContext.set('authorizationToken', response.body.authorization);
      return response;
    });
  }

  static validateAuthenticationToken() {
    const response = ScenarioDataContext.get('lastApiResponse');

    ApiResponseAssertions.shouldHaveStatus(response, 200);
    ApiResponseAssertions.shouldHaveMessage(response, 'Login realizado com sucesso');
    ApiResponseAssertions.shouldHaveAuthorizationToken(response);
  }
}
