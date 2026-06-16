import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { CustomerRegistrationFlow } from '../../../support/flows/frontend/customer-registration-flow';

Given('que o visitante acessa a tela de cadastro de usuários', () => {
  CustomerRegistrationFlow.accessUserRegistrationPage();
});

When('o visitante cadastra um usuário cliente válido pelo frontend', () => {
  CustomerRegistrationFlow.registerCustomerUser();
});

Then('a aplicação deve exibir a área de cliente', () => {
  CustomerRegistrationFlow.validateCustomerHome();
});
