import { Before, After } from '@badeball/cypress-cucumber-preprocessor';
import { ScenarioDataContext } from '../../../support/context/scenario-data-context';
import { ProductsApiService } from '../../../support/services/products-api-service';
import { UsersApiService } from '../../../support/services/users-api-service';

Before(() => {
  ScenarioDataContext.clear();
});

After(() => {
  const productId = ScenarioDataContext.get('createdProductId');
  const userId = ScenarioDataContext.get('createdUserId');
  const createdUser = ScenarioDataContext.get('createdUser');
  const authorizationToken = ScenarioDataContext.get('authorizationToken');

  let cleanupChain = cy.wrap(null, { log: false });

  if (productId && authorizationToken) {
    cleanupChain = cleanupChain.then(() => {
      return ProductsApiService.deleteProductById(productId, authorizationToken, {
        failOnStatusCode: false
      });
    });
  }

  if (userId) {
    cleanupChain = cleanupChain.then(() => {
      return UsersApiService.deleteUserById(userId, {
        failOnStatusCode: false
      });
    });
  }

  if (!userId && createdUser?.email) {
    cleanupChain = cleanupChain
      .then(() => UsersApiService.searchUserByEmail(createdUser.email))
      .then((response) => {
        const userFound = response.body.usuarios?.[0];

        if (userFound?._id) {
          return UsersApiService.deleteUserById(userFound._id, {
            failOnStatusCode: false
          });
        }

        return null;
      });
  }

  return cleanupChain.then(() => {
    ScenarioDataContext.clear();
  });
});
