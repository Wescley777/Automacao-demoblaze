# Automação do Fluxo de Login – Demoblaze

## Objetivo do Projeto  
O objetivo deste exercício é construir uma suíte de testes automatizados de ponta a ponta (E2E) para validar o fluxo de login em um site de e-commerce.  
A proposta é garantir que o processo de autenticação funcione corretamente, simulando o comportamento real do usuário em diferentes situações.

## Site Escolhido  
O site utilizado foi:  
https://www.demoblaze.com/  

Esse site foi escolhido porque é simples, funcional e estável, o que o torna ideal para fins de aprendizado e demonstração.  
Ele possui recursos básicos de uma loja virtual, como login, cadastro e carrinho de compras, sem a complexidade de um sistema real.  
Dessa forma, o foco fica totalmente na prática da automação de testes.

## Ferramentas Utilizadas  
- Node.js  
- Cypress  
- Visual Studio Code (VS Code)

Essas ferramentas foram escolhidas por serem simples de configurar, bem documentadas e amplamente utilizadas em projetos de automação de testes.  
O Cypress, especialmente, foi escolhido por sua integração nativa com JavaScript, execução rápida e interface visual intuitiva que facilita o acompanhamento dos testes.

## Estratégia de Teste  
A estratégia adotada foi realizar testes E2E (End-to-End) cobrindo o fluxo completo de login do usuário.  
Foram criados cenários que validam tanto o login bem-sucedido quanto as situações em que o sistema deve apresentar erros.

## Casos de Teste

### 1. Login com Sucesso  
**Objetivo:** Verificar se o sistema autentica corretamente um usuário válido.  
**Passos:**  
1. Acessar a página de login.  
2. Inserir usuário e senha válidos.  
3. Clicar em “Login”.  
**Resultado Esperado:** O sistema redireciona o usuário para a página inicial e exibe o nome do usuário logado.

### 2. Login com Falha (Senha Incorreta)  
**Objetivo:** Confirmar que o sistema impede o acesso de credenciais inválidas.  
**Passos:**  
1. Acessar a página de login.  
2. Inserir o nome de usuário correto e uma senha incorreta.  
3. Clicar em “Login”.  
**Resultado Esperado:** O sistema exibe uma mensagem de erro informando que o login falhou.

### 3. Login com Falha (Campos Vazios)  
**Objetivo:** Verificar se o sistema exige o preenchimento dos campos obrigatórios.  
**Passos:**  
1. Acessar a página de login.  
2. Deixar os campos de usuário e senha vazios.  
3. Clicar em “Login”.  
**Resultado Esperado:** O sistema exibe um alerta informando que os campos precisam ser preenchidos.

## Critérios de Sucesso  
O teste é considerado bem-sucedido quando:
- Todos os cenários passam conforme o comportamento esperado.  
- As mensagens de erro e o redirecionamento após o login são exibidos corretamente.

Situação atual: Todos os testes de login estão implementados e funcionando 100% no Cypress.

## Estrutura Atual do Projeto
```
cypress/
 ├── e2e/
 │    ├── cadastro/
 │    ├── cart/
 │    ├── finalizar-compra/
 │    ├── login/
 │    │    ├── _commands.cy.js
 │    │    ├── _selectors.cy.js
 │    │    └── login.cy.js
 │    ├── produto/
 │    └── spec.cy.js
 ├── support/
 │    ├── commands.js
 │    └── selectors-global.cy.js
 ├── fixtures/
 ├── node_modules/
 ├── cypress.config.js
 ├── cypress.env.json
 ├── package-lock.json
 └── package.json
```

Essa estrutura permite separar cada funcionalidade do sistema em pastas, mantendo os testes mais organizados e fáceis de manter.

- **_commands.cy.js**: contém comandos específicos de cada módulo (exemplo: login).  
- **_selectors.cy.js**: guarda os seletores dos elementos usados nos testes.  
- **commands.js**: armazena comandos globais reutilizáveis entre diferentes testes.  
- **selectors-global.cy.js**: contém seletores comuns usados em várias partes do sistema.  

## Execução dos Testes
Para executar o projeto:

1. Instalar as dependências:
   ```
   npm install
   ```
2. Abrir o painel do Cypress:
   ```
   npx cypress open
   ```
3. Executar o arquivo `login.cy.js` dentro da pasta `e2e/login`.

## Conclusão  
O projeto demonstra a automação completa do fluxo de login no site Demoblaze, cobrindo tanto os casos de sucesso quanto os de falha.  
O uso do Cypress tornou o processo de automação simples, eficiente e confiável, garantindo que o comportamento do sistema esteja de acordo com o esperado.
