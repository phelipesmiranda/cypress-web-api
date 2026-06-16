import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { ApiProductRegistrationFlow } from '../../../support/flows/api/api-product-registration-flow';

Given('que existe um usuário administrador autenticado pela API', () => {
  ApiProductRegistrationFlow.createAuthenticatedAdminUser();
});

When('é realizada a requisição de cadastro de produto pela API', () => {
  ApiProductRegistrationFlow.createProductByApi();
});

Then('a API deve retornar produto cadastrado com sucesso', () => {
  ApiProductRegistrationFlow.validateProductCreatedSuccessfully();
});
