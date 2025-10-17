import GLOBAL_SELECTORS from "../../support/selectors-global.cy";
import SELECTORS from "./_selectors.cy";

const randomId = Date.now();
const username = `usuario_${randomId}`;
const password = `Senha@${randomId}`;

export const acessarSite = () => {
  //cy.login();
  cy.visit(GLOBAL_SELECTORS.site);
};

export const acessarLogin = () => {
  cy.get(SELECTORS.MENU_SUPERIOR_HOME).click();
}

export const comprarCelular= () => {
  cy.get(SELECTORS.CATEGORIA_CELULARES).should('be.visible').click();
  cy.get(SELECTORS.SELECIONAR_PRODUTO).should('be.visible').eq(0).click();
  cy.get(SELECTORS.BTN_ADICIONAR_CARRINHO).should('be.exist').click();
  cy.get(SELECTORS.MENU_SUPERIOR_CART).click();
  cy.get(SELECTORS.IMAGEM_PRODUTO).should('be.exist');
  cy.get(SELECTORS.BTN_FINALIZAR_COMPRA).should('be.exist');
};

export const comprarOutroCelular= () => {
  cy.wait(1000);
  cy.get(SELECTORS.MENU_SUPERIOR_HOME).click();
  cy.get(SELECTORS.CATEGORIA_CELULARES).should('be.visible').click();
  cy.scrollTo('bottom');
  cy.scrollTo('bottom');
  cy.get(SELECTORS.BTN_NOVA_PAGINA).click();
  cy.get(SELECTORS.BTN_PAGINA_ANTERIOR).should('be.exist');
  cy.scrollTo('bottom');
  cy.get(SELECTORS.SELECIONAR_PRODUTO).should('be.visible').eq(1).click();
  cy.get(SELECTORS.BTN_ADICIONAR_CARRINHO).should('be.exist').click();
  cy.get(SELECTORS.MENU_SUPERIOR_CART).click();
  cy.get(SELECTORS.BTN_FINALIZAR_COMPRA).should('be.exist').click();
};

export const finalizarCompra= () => {
  cy.wait(1000);
  cy.get(SELECTORS.NAME).type('Nome Teste');
  cy.get(SELECTORS.COUNTRY).type('Brasil');
  cy.get(SELECTORS.CITY).type('São Paulo');
  cy.get(SELECTORS.CREDIT_CARD).type('1234 5678 9012 3456');
  cy.get(SELECTORS.MONTH).type('12');
  cy.get(SELECTORS.YEAR).type('2025');
  cy.get(SELECTORS.BTN_PURCHASE).click();
  cy.get(SELECTORS.MODAL_CONFIRMACAO).should('be.visible');
  cy.get(SELECTORS.BTN_OK).click();
  cy.get(SELECTORS.BTN_CLOSE).should('be.visible').click();
  //cy.get(SELECTORS.IMAGEM_PRODUTO).eq(0).should('not.exist'); não consegui validar a limpeza do carrinho
};





