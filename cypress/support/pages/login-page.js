import { LoginPageElements } from './elements/login-page-elements';

export class LoginPage {
  static visit() {
    cy.visit('/login');
  }

  static fillEmail(email) {
    cy.get(LoginPageElements.emailInput()).clearAndType(email);
  }

  static fillPassword(password) {
    cy.get(LoginPageElements.passwordInput()).clearAndType(password);
  }

  static submitLogin() {
    cy.get(LoginPageElements.enterButton()).clickWhenVisible();
  }

  static goToUserRegistration() {
    cy.get(LoginPageElements.registerLink()).clickWhenVisible();
  }

  static loginWithCredentials(email, password) {
    this.visit();
    this.fillEmail(email);
    this.fillPassword(password);
    this.submitLogin();
  }
}
