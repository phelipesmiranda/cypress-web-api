import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { AdminProductRegistrationFlow } from '../../../support/flows/frontend/admin-product-registration-flow';

Given('que existe um usuário administrador autenticado no frontend', () => {
  AdminProductRegistrationFlow.createAdminUserAndLoginByFrontend();
});

When('o administrador cadastra um produto válido pelo frontend', () => {
  AdminProductRegistrationFlow.registerProductByFrontend();
});

Then('o produto deve ser apresentado na listagem administrativa', () => {
  AdminProductRegistrationFlow.validateProductInAdministrativeList();
});
