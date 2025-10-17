import {acessarSite, cadastrarUsuario, acessarUsuario, acessarUsuarioInvalido, acessarUsuarioSenhaIncorreta} from './_commands.cy';

describe('Fluxo de teste de cadastro', () => {
  beforeEach(() => {
    acessarSite();
  });

  context('Fluxo de teste de Cadastro Test', () => {
    it('Verificando a existencia de cadastro do usuário', () => {
      cadastrarUsuario();
    });
    
    it('Realizando login com usuário válido', () => {
      acessarUsuario();
    });

    it('Realizando login com senha incorreta', () => {
      acessarUsuarioSenhaIncorreta();
    }); 

    it('Tentando login de usuário com campo obrigatório não preenchido', () => {
      acessarUsuarioInvalido();
    });
  });
});