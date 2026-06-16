Cypress.Commands.add('getByDataTestId', (testId, options = {}) => {
  return cy.get(`[data-testid="${testId}"]`, options);
});

Cypress.Commands.add('containsText', (text, options = {}) => {
  return cy.contains(text, options);
});

Cypress.Commands.add('clearAndType', { prevSubject: 'element' }, (subject, value) => {
  return cy.wrap(subject).clear().type(value, { log: true });
});

Cypress.Commands.add('clickWhenVisible', { prevSubject: 'element' }, (subject) => {
  return cy.wrap(subject).should('be.visible').click();
});
