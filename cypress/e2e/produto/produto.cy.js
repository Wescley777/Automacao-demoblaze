import SELECTORS from './_selectors.cy';
import {acessarSite, acessarLogin, comprarCelular, comprarOutroCelular, comprarNotebook, comprarOutroNotebook, comprarMonitor, comprarOutroMonitor} from './_commands.cy';

describe('Fluxo de teste de cadastro', () => {
  beforeEach(() => {
    acessarSite();
    acessarLogin();
  });

  context('Fluxo de teste de Cadastro Test', () => {
    it('Adicionando um celular ao carrinho', () => {
      comprarCelular();
      });


    it('Realizando compra de celulares', () => {
      comprarCelular();
      comprarOutroCelular();
      });


    it('Adicionando um notebook ao carrinho', () => {
      comprarNotebook();
      });


    it('Realizando compra de notebooks', () => {
      comprarNotebook();
      comprarOutroNotebook();
      });


    it('Adicionando um monitor ao carrinho', () => {
      comprarMonitor();
      });

    it('Realizando compra de monitores', () => {
      comprarMonitor();
      comprarOutroMonitor();
      });
    });
});