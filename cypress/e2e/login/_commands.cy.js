import GLOBAL_SELECTORS from "../../support/selectors-global.cy";
import SELECTORS from "./_selectors.cy";

const email = Cypress.env('email');
const senha = Cypress.env('senha');

export const acessarSite = () => {
  cy.visit(GLOBAL_SELECTORS.site);
  //cy.login();
};

Cypress.Commands.add('signup', () => {
  const email = Cypress.env('email');
  const senha = Cypress.env('senha');

  cy.get(SELECTORS.MENU_SUPERIOR_SIGN_UP).click();
  cy.wait(1000);
  cy.get(SELECTORS.USER_NAME_1).should('be.visible').type(email);
  cy.get(SELECTORS.PASSWORD_1).should('be.visible').type(senha);
  cy.get(SELECTORS.BTN_SIGN_UP).click();
});

Cypress.Commands.add('login', () => {
  const email = Cypress.env('email');
  const senha = Cypress.env('senha');

  cy.get(SELECTORS.MENU_SUPERIOR_LOGIN).click();
  cy.wait(1000);
  cy.get(SELECTORS.USER_NAME).should('be.visible').type(email);
  cy.get(SELECTORS.PASSWORD).should('be.visible').type(senha);
  cy.get(SELECTORS.BTN_lOGIN).click();
});

export const cadastrarUsuario= () => {
  cy.signup(email, senha);
  cy.on('window:alert', (msg) => {expect(msg).to.match(/This user already exist/);});
};

export const acessarUsuario= () => { 
  cy.login(email, senha);
  cy.get(SELECTORS.BEM_VINDO_USUARIO).should('be.visible').and('contain.text', `Welcome ${email}`);
  cy.get(SELECTORS.LOGOUT).should('be.exist').click();
};

export const acessarUsuarioSenhaIncorreta= () => {
  cy.login(email, "123456789");
  cy.on('window:alert', (msg) => {expect(msg).to.match(/Wrong password/);});
};

export const acessarUsuarioInvalido = () => {
  cy.get(SELECTORS.MENU_SUPERIOR_LOGIN).click();
  cy.wait(1000); 
  cy.get(SELECTORS.BTN_lOGIN).click();
  cy.on('window:alert', (msg) => {expect(msg).to.match(/Please fill out Username and Password./);});
};