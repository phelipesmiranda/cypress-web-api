export class FrontendAssertions {
  static shouldHaveUrlContaining(expectedPath) {
    cy.url().should('include', expectedPath);
  }

  static shouldDisplayText(expectedText) {
    cy.contains(expectedText).should('be.visible');
  }

  static shouldDisplayElement(selector) {
    cy.get(selector).should('be.visible');
  }

  static shouldRegisterEvidence(name) {
    cy.screenshot(name, { capture: 'runner' });
  }
}
