import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { ApiAuthenticationFlow } from '../../../support/flows/api/api-authentication-flow';

Given('que existe um usuário administrador cadastrado pela API', () => {
  ApiAuthenticationFlow.createAdminUserForAuthentication();
});

When('é realizada a autenticação pela API', () => {
  ApiAuthenticationFlow.authenticateCreatedUser();
});

Then('a API deve retornar token de autenticação', () => {
  ApiAuthenticationFlow.validateAuthenticationToken();
});
