import { ProductRegistrationPageElements } from './elements/product-registration-page-elements';

export class ProductRegistrationPage {
  static fillName(name) {
    cy.get(ProductRegistrationPageElements.nameInput()).clearAndType(name);
  }

  static fillPrice(price) {
    cy.get(ProductRegistrationPageElements.priceInput()).clearAndType(String(price));
  }

  static fillDescription(description) {
    cy.get(ProductRegistrationPageElements.descriptionInput()).clearAndType(description);
  }

  static fillQuantity(quantity) {
    cy.get(ProductRegistrationPageElements.quantityInput()).clearAndType(String(quantity));
  }

  static submitRegistration() {
    cy.get(ProductRegistrationPageElements.registerButton()).clickWhenVisible();
  }

  static registerProduct(product) {
    this.fillName(product.nome);
    this.fillPrice(product.preco);
    this.fillDescription(product.descricao);
    this.fillQuantity(product.quantidade);
    this.submitRegistration();
  }
}
