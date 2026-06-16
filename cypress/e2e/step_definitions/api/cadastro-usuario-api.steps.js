import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { ApiUserRegistrationFlow } from '../../../support/flows/api/api-user-registration-flow';

Given('que existe uma massa válida para usuário administrador', () => {
  ApiUserRegistrationFlow.prepareAdminUserPayload();
});

When('é realizada a requisição de cadastro de usuário pela API', () => {
  ApiUserRegistrationFlow.createUserByApi();
});

Then('a API deve retornar usuário cadastrado com sucesso', () => {
  ApiUserRegistrationFlow.validateUserCreatedSuccessfully();
});
