import {acessarSite, acessarLogin, comprarCelular, comprarOutroCelular, finalizarCompra} from './_commands.cy';

describe('Fluxo de teste de cadastro', () => {
  beforeEach(() => {
    acessarSite();
    acessarLogin();
  });

  context('Fluxo de teste de Cadastro Test', () => {
    it('Realizando compra de celulares e zerando o carrinho', () => {
      comprarCelular();
      comprarOutroCelular();
      finalizarCompra();
      });
    });
});