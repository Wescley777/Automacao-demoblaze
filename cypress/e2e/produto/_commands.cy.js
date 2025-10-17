import GLOBAL_SELECTORS from "../../support/selectors-global.cy";
import SELECTORS from "./_selectors.cy";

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

export const comprarNotebook= () => {
  cy.get(SELECTORS.SELECIONAR_PRODUTO).should('be.visible').eq(0).click();
  cy.get(SELECTORS.BTN_ADICIONAR_CARRINHO).should('be.exist').click();
  cy.get(SELECTORS.MENU_SUPERIOR_CART).click();
  cy.get(SELECTORS.IMAGEM_PRODUTO).should('be.exist');
  cy.get(SELECTORS.BTN_FINALIZAR_COMPRA).should('be.exist');
};

export const comprarOutroNotebook= () => {
  cy.get(SELECTORS.MENU_SUPERIOR_HOME).click();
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

export const comprarMonitor= () => {
  cy.get(SELECTORS.CATEGORIA_MONITOR).should('be.visible').click();
  cy.get(SELECTORS.SELECIONAR_PRODUTO).should('be.visible').eq(0).click();
  cy.get(SELECTORS.BTN_ADICIONAR_CARRINHO).should('be.exist').click();
  cy.get(SELECTORS.MENU_SUPERIOR_CART).click();
  cy.get(SELECTORS.IMAGEM_PRODUTO).should('be.exist');
  cy.get(SELECTORS.BTN_FINALIZAR_COMPRA).should('be.exist');
};

export const comprarOutroMonitor= () => {
  cy.get(SELECTORS.MENU_SUPERIOR_HOME).click();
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







