import { ApiResponseAssertions } from '../../assertions/api-response-assertions';
import { ScenarioDataContext } from '../../context/scenario-data-context';
import { UserFactory } from '../../factories/user-factory';
import { UsersApiService } from '../../services/users-api-service';

export class ApiUserRegistrationFlow {
  static prepareAdminUserPayload() {
    const user = UserFactory.createAdminUser();
    ScenarioDataContext.set('userPayload', user);
  }

  static createUserByApi() {
    const user = ScenarioDataContext.get('userPayload');

    return UsersApiService.createUser(user).then((response) => {
      ScenarioDataContext.set('createdUserId', response.body._id);
      ScenarioDataContext.set('createdUser', user);
      return response;
    });
  }

  static validateUserCreatedSuccessfully() {
    const response = ScenarioDataContext.get('lastApiResponse');

    ApiResponseAssertions.shouldHaveStatus(response, 201);
    ApiResponseAssertions.shouldHaveMessage(response, 'Cadastro realizado com sucesso');
    ApiResponseAssertions.shouldHaveProperty(response, '_id');
  }
}
