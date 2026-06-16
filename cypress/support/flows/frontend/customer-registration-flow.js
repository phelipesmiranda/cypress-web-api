import { FrontendAssertions } from '../../assertions/frontend-assertions';
import { ScenarioDataContext } from '../../context/scenario-data-context';
import { UserFactory } from '../../factories/user-factory';
import { UserRegistrationPage } from '../../pages/user-registration-page';

export class CustomerRegistrationFlow {
  static accessUserRegistrationPage() {
    UserRegistrationPage.visit();
  }

  static registerCustomerUser() {
    const customerUser = UserFactory.createCustomerUser();
    ScenarioDataContext.set('createdUser', customerUser);

    UserRegistrationPage.registerUser(customerUser);
  }

  static validateCustomerHome() {
    FrontendAssertions.shouldHaveUrlContaining('/home');
    FrontendAssertions.shouldRegisterEvidence('frontend-cadastro-usuario-cliente-sucesso');
  }
}
