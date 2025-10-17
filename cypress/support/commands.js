import GLOBAL_SELECTORS from "../support/selectors-global.cy.js";

Cypress.Commands.add('login', () => {
  const email = Cypress.env('email');
  const senha = Cypress.env('senha');

  cy.session([email, senha], () => {
    cy.visit('https://www.demoblaze.com/');
    cy.get(GLOBAL_SELECTORS.MENU_SUPERIOR_LOGIN).click();
    cy.wait(1000);
    cy.get(GLOBAL_SELECTORS.USER_NAME).should('be.visible').type(email);
    cy.get(GLOBAL_SELECTORS.PASSWORD).should('be.visible').type(senha);
    cy.get(GLOBAL_SELECTORS.BTN_lOGIN).click();
  });
});
