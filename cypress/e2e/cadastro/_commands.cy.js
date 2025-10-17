import GLOBAL_SELECTORS from "../../support/selectors-global.cy";
import SELECTORS from "./_selectors.cy";

let email = Cypress.env('email');
let senha = Cypress.env('senha');

export const acessarSite = () => {
  cy.visit(GLOBAL_SELECTORS.site);
};

// Comando customizado com parâmetros
Cypress.Commands.add('signup', (username, password) => {
  cy.get(SELECTORS.MENU_SUPERIOR_SIGN_UP).click();
  cy.wait(1000);
  cy.get(SELECTORS.USER_NAME_1).should('be.visible').type(username);
  cy.get(SELECTORS.PASSWORD_1).should('be.visible').type(password);
  cy.get(SELECTORS.BTN_SIGN_UP).eq(1).click();
});

export const cadastrarUsuario = () => {
  const randomId = Date.now();
  const username = `usuario_${randomId}`;
  const password = `Senha@${randomId}`;

  cy.signup(username, password);
  cy.on('window:alert', (str) => {
    expect(str).to.match(/Sign up successful/);
  });
  cy.get(SELECTORS.MODAL_LOGIN_1).should('not.be.visible');
};

export const cadastrarUsuarioDuplicidade = () => {
  cy.signup(email, senha);
  cy.on('window:alert', (str) => {
    expect(str).to.match(/This user already exist/);
  });
  cy.get(SELECTORS.MODAL_LOGIN_1).should('be.visible');
};

export const cadastrarUsuarioComEmailValido = () => {
  cy.signup(email, '123456789');
  cy.on('window:alert', (str) => {
    expect(str).to.match(/This user already exist/);
  });
  cy.get(SELECTORS.MODAL_LOGIN_1).should('be.visible');
};

export const cadastrarUsuarioInvalido = () => {
  cy.get(SELECTORS.MENU_SUPERIOR_SIGN_UP).click();
  cy.get(SELECTORS.BTN_SIGN_UP).should('be.visible').eq(1).click();
  cy.on('window:alert', (str) => {
    expect(str).to.match(/Please fill out Username and Password./);
  });
  cy.get(SELECTORS.MODAL_LOGIN_1).should('be.visible');
};
