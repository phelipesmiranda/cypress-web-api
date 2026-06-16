import { UserRegistrationPageElements } from './elements/user-registration-page-elements';

export class UserRegistrationPage {
  static visit() {
    cy.visit('/cadastrarusuarios');
  }

  static fillName(name) {
    cy.get(UserRegistrationPageElements.nameInput()).clearAndType(name);
  }

  static fillEmail(email) {
    cy.get(UserRegistrationPageElements.emailInput()).clearAndType(email);
  }

  static fillPassword(password) {
    cy.get(UserRegistrationPageElements.passwordInput()).clearAndType(password);
  }

  static markAdministratorWhenNeeded(isAdministrator) {
    if (isAdministrator) {
      cy.get(UserRegistrationPageElements.adminCheckbox()).check({ force: true });
    }
  }

  static submitRegistration() {
    cy.get(UserRegistrationPageElements.registerButton()).clickWhenVisible();
  }

  static registerUser(user) {
    this.visit();
    this.fillName(user.nome);
    this.fillEmail(user.email);
    this.fillPassword(user.password);
    this.markAdministratorWhenNeeded(user.administrador === 'true');
    this.submitRegistration();
  }
}
