import SELECTORS from './_selectors.cy';
import {acessarSite, cadastrarUsuario, cadastrarUsuarioInvalido, cadastrarUsuarioDuplicidade, cadastrarUsuarioComEmailValido} from './_commands.cy';

describe('Fluxo de teste de cadastro', () => {
  beforeEach(() => {
    acessarSite();
  });

  context('Fluxo de teste de Cadastro Test', () => {
    it('Realizando cadastro de um novo usuário com sucesso', () => {
      cadastrarUsuario();
      });

    it('Realizando cadastro com usuário já cadastrado', () => {
      cadastrarUsuarioDuplicidade();
    });

    it('Realizando cadastro com usuário já cadastrado, mas senha inválida', () => {
      cadastrarUsuarioComEmailValido();
    });

    it('Realizando cadastro sem preencher email e senha', () => {
      cadastrarUsuarioInvalido();
    });
  });
});