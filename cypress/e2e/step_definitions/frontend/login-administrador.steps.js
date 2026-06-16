import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { FrontendLoginFlow } from '../../../support/flows/frontend/frontend-login-flow';

Given('que existe um usuário administrador válido', () => {
  FrontendLoginFlow.createAdminUserByApi();
});

When('o usuário administrador realiza login pelo frontend', () => {
  FrontendLoginFlow.loginWithCreatedAdminUser();
});

Then('a aplicação deve exibir a área administrativa', () => {
  FrontendLoginFlow.validateAdminHome();
});
