import { AdminHomePageElements } from './elements/admin-home-page-elements';

export class AdminHomePage {
  static goToProductRegistration() {
    cy.get(AdminHomePageElements.registerProductsButton()).clickWhenVisible();
  }

  static logout() {
    cy.get(AdminHomePageElements.logoutButton()).clickWhenVisible();
  }
}
