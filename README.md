# Automação ServeRest com Cypress, JavaScript, BDD, Page Objects e API Services

Projeto de automação de testes desenvolvido em JavaScript para o desafio prático de Cypress da aplicação ServeRest.

A solução contempla testes E2E de frontend e testes automatizados de API no mesmo repositório, utilizando Cypress, BDD com Gherkin/Cucumber, Page Objects para frontend, Services para API, Flows para orquestração, Assertions centralizadas, massa dinâmica, limpeza de dados, vídeos, screenshots e relatório HTML.

A arquitetura foi organizada em camadas para manter separação clara de responsabilidades, facilitar manutenção e permitir evolução do projeto sem duplicação de lógica.

Fluxo principal da automação:

```text
Features -> Step Definitions -> Flows -> Pages / Services -> Assertions -> Support
```

Fluxo aplicado ao frontend:

```text
Feature (.feature)
   ↓
Step Definition
   ↓
Flow
   ↓
Page Object
   ↓
Elements
   ↓
Commands / Assertions
   ↓
Cypress
```

Fluxo aplicado à API:

```text
Feature (.feature)
   ↓
Step Definition
   ↓
Flow
   ↓
Service
   ↓
ApiClient
   ↓
Assertions
   ↓
Cypress cy.request
```

---

<a id="indice"></a>

## Índice

* [Objetivo](#objetivo)
* [Escopo do desafio](#escopo-do-desafio)
* [Stack utilizada](#stack-utilizada)
* [Por que JavaScript neste projeto](#por-que-javascript-neste-projeto)
* [Por que Cucumber/Gherkin e não Reqnroll](#por-que-cucumbergherkin-e-nao-reqnroll)
* [Requisitos do ambiente](#requisitos-do-ambiente)
* [Instalação do zero no Windows](#instalacao-do-zero-no-windows)
* [Extensões recomendadas no VS Code](#extensoes-recomendadas-no-vs-code)
* [Clone e instalação do projeto](#clone-e-instalacao-do-projeto)
* [Configuração de ambiente](#configuracao-de-ambiente)
* [Estrutura completa do projeto](#estrutura-completa-do-projeto)
* [Camadas e responsabilidades](#camadas-e-responsabilidades)
* [Cenários automatizados](#cenarios-automatizados)
* [Padrão de escrita BDD](#padrao-de-escrita-bdd)
* [Page Objects e Elements](#page-objects-e-elements)
* [Services de API](#services-de-api)
* [Flows](#flows)
* [Assertions](#assertions)
* [Factories e massa de dados](#factories-e-massa-de-dados)
* [Contexto do cenário](#contexto-do-cenario)
* [Hooks e limpeza de dados](#hooks-e-limpeza-de-dados)
* [Comandos disponíveis](#comandos-disponiveis)
* [Execução local](#execucao-local)
* [Execução por tags](#execucao-por-tags)
* [Evidências: screenshots, vídeos e relatório](#evidencias-screenshots-videos-e-relatorio)
* [Relatório HTML](#relatorio-html)
* [Pipeline GitHub Actions](#pipeline-github-actions)
* [Padrão de commits](#padrao-de-commits)
* [Checklist de entrega](#checklist-de-entrega)
* [Troubleshooting](#troubleshooting)
* [Considerações finais](#consideracoes-finais)

---

<a id="objetivo"></a>

## Objetivo

Este projeto tem como objetivo automatizar os principais fluxos solicitados no desafio prático da aplicação ServeRest, mantendo uma estrutura simples de executar e organizada como um projeto profissional.

O projeto atende aos seguintes pontos:

* Execução de cenários E2E de frontend com Cypress.
* Execução de cenários de API com Cypress usando `cy.request`.
* Escrita dos cenários em BDD com arquivos `.feature`.
* Organização em camadas com baixa duplicação.
* Utilização de Page Objects no frontend.
* Utilização de Services para chamadas de API.
* Utilização de Flows para concentrar regra de automação e orquestração.
* Utilização de Assertions centralizadas.
* Criação de massa dinâmica para evitar conflito de dados.
* Limpeza de usuários e produtos criados durante a execução.
* Geração de screenshots.
* Geração de vídeos.
* Geração de relatório HTML próprio a partir do JSON do Cucumber.
* Execução local e em pipeline.

---

<a id="escopo-do-desafio"></a>

## Escopo do desafio

O desafio solicita a construção de testes automatizados com Cypress para a aplicação ServeRest.

Aplicações utilizadas:

```text
Frontend: https://front.serverest.dev
API:      https://serverest.dev
```

Escopo implementado:

```text
3 cenários E2E de frontend
3 cenários automatizados de API
1 único repositório
```

Cenários frontend implementados:

```text
Login administrador
Cadastro de usuário cliente
Cadastro de produto por administrador
```

Cenários API implementados:

```text
Cadastro de usuário administrador
Autenticação de usuário administrador
Cadastro de produto autenticado
```

---

<a id="stack-utilizada"></a>

## Stack utilizada

### Linguagem

```text
JavaScript
```

### Framework principal

```text
Cypress
```

### BDD

```text
Gherkin
Cucumber Preprocessor para Cypress
@badeball/cypress-cucumber-preprocessor
```

### Empacotamento dos arquivos BDD

```text
@bahmutov/cypress-esbuild-preprocessor
esbuild
```

### Relatório

```text
Relatório HTML próprio gerado por script Node.js
JSON do Cucumber gerado pelo @badeball/cypress-cucumber-preprocessor
```

### Evidências nativas do Cypress

```text
Screenshots
Videos
```

### CI/CD

```text
GitHub Actions
```

### Versões fixadas no package.json

```json
{
  "cypress": "15.17.0",
  "@badeball/cypress-cucumber-preprocessor": "24.0.1",
  "@bahmutov/cypress-esbuild-preprocessor": "2.2.8",
  "esbuild": "0.28.1"
}
```

---

<a id="por-que-javascript-neste-projeto"></a>

## Por que JavaScript neste projeto

Este projeto foi criado em JavaScript por ser a escolha mais objetiva para um desafio prático com Cypress.

O Cypress pertence ao ecossistema JavaScript e não exige TypeScript para entregar uma automação bem estruturada. Para um desafio com escopo de 6 cenários, JavaScript reduz complexidade inicial, evita configuração adicional de `tsconfig`, reduz risco de problemas de tipagem na máquina avaliadora e mantém a execução direta.

A escolha não impede a aplicação de boas práticas. O projeto mantém:

* Classes com nomes descritivos.
* Separação de responsabilidades.
* Page Objects.
* Services.
* Flows.
* Assertions centralizadas.
* Factories.
* Contexto de cenário.
* Hooks de limpeza.
* Relatórios e evidências.

Em um projeto corporativo maior, TypeScript pode ser avaliado por causa de tipagem estática, refatoração assistida e contratos mais rígidos. Para este desafio, JavaScript torna a entrega mais simples, clara e rápida de validar.

---

<a id="por-que-cucumbergherkin-e-nao-reqnroll"></a>

## Por que Cucumber/Gherkin e não Reqnroll

Reqnroll é uma excelente ferramenta para projetos .NET com C#, principalmente quando a automação usa NUnit, xUnit ou MSTest.

Neste projeto, a stack é Cypress com JavaScript. Por esse motivo, o uso de Reqnroll não seria natural, pois adicionaria uma camada externa de outro ecossistema e deixaria a solução mais complexa do que o necessário.

Para Cypress, a abordagem correta é usar Gherkin/Cucumber com:

```text
@badeball/cypress-cucumber-preprocessor
```

Com isso, os arquivos BDD usam a extensão:

```text
.feature
```

E os steps ficam em JavaScript:

```text
.steps.js
```

Exemplo:

```text
cypress/e2e/frontend/login-administrador.feature
cypress/e2e/step_definitions/frontend/login-administrador.steps.js
```

Essa decisão mantém BDD no projeto, mas respeita o ecossistema do Cypress.

---

<a id="requisitos-do-ambiente"></a>

## Requisitos do ambiente

### Obrigatório

O ambiente do analista deve possuir:

```text
Node.js 20 ou superior
npm 10 ou superior
Google Chrome instalado
Git instalado
VS Code ou editor equivalente
Acesso à internet para baixar dependências npm e acessar ServeRest
```

### Conferência das versões

```powershell
node -v
npm -v
git --version
```

Resultado esperado:

```text
node >= 20.x
npm >= 10.x
git instalado
```

### Observação sobre Cypress

O Cypress baixa um binário próprio durante a instalação. Em redes corporativas com proxy, firewall ou inspeção SSL, pode ser necessário liberar o download ou configurar proxy no npm.

---

<a id="instalacao-do-zero-no-windows"></a>

## Instalação do zero no Windows

Esta seção descreve uma preparação completa para uma máquina nova do analista.

### 1. Instalar Git

Instalação via winget:

```powershell
winget install -e --id Git.Git
```

Validar instalação:

```powershell
git --version
```

### 2. Instalar Node.js LTS

Instalação via winget:

```powershell
winget install -e --id OpenJS.NodeJS.LTS
```

Fechar e abrir novamente o terminal após a instalação.

Validar instalação:

```powershell
node -v
npm -v
```

### 3. Instalar Google Chrome

Instalação via winget:

```powershell
winget install -e --id Google.Chrome
```

### 4. Instalar VS Code

Instalação via winget:

```powershell
winget install -e --id Microsoft.VisualStudioCode
```

Validar instalação do comando `code`:

```powershell
code --version
```

### 5. Configurar política de execução do PowerShell quando necessário

Caso scripts npm apresentem bloqueio de execução no PowerShell, o terminal deve ser aberto como usuário comum e o comando abaixo pode ser aplicado para o usuário atual:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

---

<a id="extensoes-recomendadas-no-vs-code"></a>

## Extensões recomendadas no VS Code

O projeto inclui o arquivo:

```text
.vscode/extensions.json
```

Esse arquivo faz o VS Code sugerir as extensões recomendadas quando o repositório é aberto.

### Extensão principal para BDD

```text
Nome: Cucumber
Identificador: CucumberOpen.cucumber-official
```

Instalação pelo terminal:

```powershell
code --install-extension CucumberOpen.cucumber-official
```

Finalidade:

```text
Syntax highlight para arquivos .feature
Suporte a Gherkin
Autocomplete de steps
Navegação entre Feature e Step Definition
Melhor leitura dos cenários BDD
```

### Extensões opcionais

```text
Cypress Helper
Prettier
ESLint
```

Instalação pelo terminal:

```powershell
code --install-extension shelex.vscode-cy-helper
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
```

### Configuração do VS Code

O projeto inclui:

```text
.vscode/settings.json
```

Configuração aplicada:

```json
{
  "cucumber.features": [
    "cypress/e2e/**/*.feature"
  ],
  "cucumber.glue": [
    "cypress/e2e/step_definitions/**/*.js"
  ],
  "editor.formatOnSave": true,
  "files.eol": "\n"
}
```

---

<a id="clone-e-instalacao-do-projeto"></a>

## Clone e instalação do projeto

### 1. Clonar o repositório

```powershell
git clone <url-do-repositorio>
```

### 2. Acessar a pasta

```powershell
cd serverest-cypress-js-tests
```

### 3. Instalar dependências

```powershell
npm install
```

Esse comando instala todas as dependências declaradas no `package.json`, incluindo o Cypress local do projeto.

O Cypress não deve ser instalado globalmente. A execução deve ser feita por `npm run` ou `npx`, porque dessa forma o projeto usa a versão definida no repositório.

Quando o `package-lock.json` estiver presente, o npm usa esse arquivo para resolver as versões exatas das dependências. Por isso, o `package-lock.json` deve permanecer versionado, desde que esteja apontando para o registry público do npm.

Para validar o registry configurado na máquina, pode ser usado:

```powershell
npm config get registry
```

O retorno esperado é:

```text
https://registry.npmjs.org/
```

### 4. Validar o binário do Cypress

```powershell
npm run cy:verify
```

### 5. Abrir o Cypress em modo interativo

```powershell
npm run cy:open
```

### 6. Executar todos os testes em modo headless

```powershell
npm test
```

### 7. Executar todos os testes com relatório

```powershell
npm run test:report
```

---

<a id="configuracao-de-ambiente"></a>

## Configuração de ambiente

O projeto já possui valores padrão para frontend e API.

Valores padrão:

```text
Frontend: https://front.serverest.dev
API:      https://serverest.dev
Senha:    Teste@123456
```

Esses valores estão configurados em:

```text
cypress.config.js
```

Também podem ser sobrescritos por variáveis de ambiente.

### Arquivo de exemplo

O projeto possui:

```text
.env.example
```

Conteúdo:

```text
CYPRESS_FRONTEND_BASE_URL=https://front.serverest.dev
CYPRESS_API_BASE_URL=https://serverest.dev
CYPRESS_DEFAULT_PASSWORD=Teste@123456
```

### Sobrescrever URLs no PowerShell

```powershell
$env:CYPRESS_FRONTEND_BASE_URL="https://front.serverest.dev"
$env:CYPRESS_API_BASE_URL="https://serverest.dev"
npm test
```

### Sobrescrever URLs no CMD

```bat
set CYPRESS_FRONTEND_BASE_URL=https://front.serverest.dev && set CYPRESS_API_BASE_URL=https://serverest.dev && npm test
```

---

<a id="estrutura-completa-do-projeto"></a>

## Estrutura completa do projeto

```text
serverest-cypress-js-tests/
├─ .github/
│  └─ workflows/
│     └─ cypress.yml
├─ .vscode/
│  ├─ extensions.json
│  └─ settings.json
├─ cypress/
│  ├─ downloads/
│  │  └─ .gitkeep
│  ├─ e2e/
│  │  ├─ api/
│  │  │  ├─ autenticacao-api.feature
│  │  │  ├─ cadastro-produto-api.feature
│  │  │  └─ cadastro-usuario-api.feature
│  │  ├─ frontend/
│  │  │  ├─ cadastro-produto-administrador.feature
│  │  │  ├─ cadastro-usuario-cliente.feature
│  │  │  └─ login-administrador.feature
│  │  └─ step_definitions/
│  │     ├─ api/
│  │     │  ├─ autenticacao-api.steps.js
│  │     │  ├─ cadastro-produto-api.steps.js
│  │     │  └─ cadastro-usuario-api.steps.js
│  │     └─ frontend/
│  │        ├─ cadastro-produto-administrador.steps.js
│  │        ├─ cadastro-usuario-cliente.steps.js
│  │        └─ login-administrador.steps.js
│  ├─ fixtures/
│  │  └─ .gitkeep
│  ├─ reports/
│  │  ├─ cucumber/
│  │  │  └─ .gitkeep
│  │  ├─ html/
│  │  │  └─ .gitkeep
│  │  └─ .gitkeep
│  ├─ screenshots/
│  │  └─ .gitkeep
│  ├─ support/
│  │  ├─ assertions/
│  │  │  ├─ api-response-assertions.js
│  │  │  └─ frontend-assertions.js
│  │  ├─ config/
│  │  │  └─ environment.js
│  │  ├─ context/
│  │  │  └─ scenario-data-context.js
│  │  ├─ factories/
│  │  │  ├─ product-factory.js
│  │  │  └─ user-factory.js
│  │  ├─ flows/
│  │  │  ├─ api/
│  │  │  │  ├─ api-authentication-flow.js
│  │  │  │  ├─ api-product-registration-flow.js
│  │  │  │  └─ api-user-registration-flow.js
│  │  │  └─ frontend/
│  │  │     ├─ admin-product-registration-flow.js
│  │  │     ├─ customer-registration-flow.js
│  │  │     └─ frontend-login-flow.js
│  │  ├─ hooks/
│  │  │  └─ test-lifecycle-hooks.js
│  │  ├─ pages/
│  │  │  ├─ elements/
│  │  │  │  ├─ admin-home-page-elements.js
│  │  │  │  ├─ login-page-elements.js
│  │  │  │  ├─ product-registration-page-elements.js
│  │  │  │  └─ user-registration-page-elements.js
│  │  │  ├─ admin-home-page.js
│  │  │  ├─ login-page.js
│  │  │  ├─ product-registration-page.js
│  │  │  └─ user-registration-page.js
│  │  ├─ services/
│  │  │  ├─ api-client.js
│  │  │  ├─ auth-api-service.js
│  │  │  ├─ products-api-service.js
│  │  │  └─ users-api-service.js
│  │  ├─ utils/
│  │  │  └─ string-utils.js
│  │  ├─ commands.js
│  │  └─ e2e.js
│  └─ videos/
│     └─ .gitkeep
├─ scripts/
│  ├─ clean-artifacts.js
│  └─ open-html-report.js
├─ .editorconfig
├─ .env.example
├─ .gitignore
├─ cypress.config.js
├─ package.json
└─ README.md
```

---

<a id="camadas-e-responsabilidades"></a>

## Camadas e responsabilidades

### `cypress/e2e/frontend`

Contém os arquivos `.feature` dos cenários E2E de frontend.

Responsabilidade:

```text
Descrever o comportamento esperado da aplicação web em linguagem de negócio.
```

### `cypress/e2e/api`

Contém os arquivos `.feature` dos cenários de API.

Responsabilidade:

```text
Descrever o comportamento esperado dos endpoints da API ServeRest.
```

### `cypress/e2e/step_definitions`

Contém os steps que conectam Gherkin com código JavaScript.

Responsabilidade:

```text
Manter steps curtos, sem regra pesada e sem seletores diretamente no step.
```

Padrão adotado:

```text
Step Definition chama Flow.
Flow chama Page ou Service.
Assertion fica centralizada.
```

### `cypress/support/pages`

Contém Page Objects do frontend.

Responsabilidade:

```text
Representar ações de tela em métodos reutilizáveis.
```

Exemplo de classes:

```text
LoginPage
UserRegistrationPage
AdminHomePage
ProductRegistrationPage
```

### `cypress/support/pages/elements`

Contém os seletores do frontend.

Responsabilidade:

```text
Centralizar seletores e evitar duplicação de data-testid nos Page Objects.
```

Exemplo de classes:

```text
LoginPageElements
UserRegistrationPageElements
AdminHomePageElements
ProductRegistrationPageElements
```

### `cypress/support/services`

Contém os serviços responsáveis pelas chamadas HTTP.

Responsabilidade:

```text
Encapsular requisições de API e manter endpoint fora dos steps.
```

Exemplo de classes:

```text
ApiClient
UsersApiService
AuthApiService
ProductsApiService
```

### `cypress/support/flows`

Contém os fluxos de automação.

Responsabilidade:

```text
Orquestrar passos técnicos, dados, serviços, páginas e validações.
```

Exemplo de classes:

```text
FrontendLoginFlow
CustomerRegistrationFlow
AdminProductRegistrationFlow
ApiUserRegistrationFlow
ApiAuthenticationFlow
ApiProductRegistrationFlow
```

### `cypress/support/assertions`

Contém asserções reutilizáveis.

Responsabilidade:

```text
Padronizar validações e mensagens de falha.
```

### `cypress/support/factories`

Contém a geração de massas dinâmicas.

Responsabilidade:

```text
Criar usuários e produtos com dados únicos para reduzir conflito entre execuções.
```

### `cypress/support/context`

Contém o contexto compartilhado do cenário.

Responsabilidade:

```text
Guardar dados temporários do cenário, como usuário criado, token, produto e último response.
```

### `cypress/e2e/step_definitions/hooks`

Contém hooks de ciclo de vida.

Responsabilidade:

```text
Limpar contexto antes do cenário e remover massas criadas após a execução.
```

### `scripts`

Contém scripts auxiliares do projeto.

Responsabilidade:

```text
Limpar artefatos e abrir relatório HTML.
```

---

<a id="cenarios-automatizados"></a>

## Cenários automatizados

### Frontend

#### Login administrador

Arquivo:

```text
cypress/e2e/frontend/login-administrador.feature
```

Fluxo:

```text
Cria usuário administrador pela API
Realiza login pela interface
Valida redirecionamento para área administrativa
Registra screenshot de sucesso
Remove usuário criado
```

#### Cadastro de usuário cliente

Arquivo:

```text
cypress/e2e/frontend/cadastro-usuario-cliente.feature
```

Fluxo:

```text
Acessa tela de cadastro
Cria usuário cliente pela interface
Valida redirecionamento para área de cliente
Registra screenshot de sucesso
Busca o usuário por e-mail pela API
Remove usuário criado
```

#### Cadastro de produto por administrador

Arquivo:

```text
cypress/e2e/frontend/cadastro-produto-administrador.feature
```

Fluxo:

```text
Cria usuário administrador pela API
Autentica usuário pela API para obter token de limpeza
Realiza login pela interface
Acessa cadastro de produto
Cadastra produto pela interface
Valida produto na listagem administrativa
Busca produto por nome pela API
Remove produto criado
Remove usuário criado
```

### API

#### Cadastro de usuário administrador

Arquivo:

```text
cypress/e2e/api/cadastro-usuario-api.feature
```

Fluxo:

```text
Gera payload de usuário administrador
Envia POST /usuarios
Valida status 201
Valida mensagem de sucesso
Valida retorno do _id
Remove usuário criado
```

#### Autenticação via API

Arquivo:

```text
cypress/e2e/api/autenticacao-api.feature
```

Fluxo:

```text
Cria usuário administrador pela API
Envia POST /login
Valida status 200
Valida mensagem de sucesso
Valida token authorization
Remove usuário criado
```

#### Cadastro de produto via API

Arquivo:

```text
cypress/e2e/api/cadastro-produto-api.feature
```

Fluxo:

```text
Cria usuário administrador pela API
Realiza login pela API
Gera payload de produto
Envia POST /produtos com token
Valida status 201
Valida mensagem de sucesso
Valida retorno do _id
Remove produto criado
Remove usuário criado
```

---

<a id="padrao-de-escrita-bdd"></a>

## Padrão de escrita BDD

Os cenários foram escritos em português com Gherkin.

Exemplo:

```gherkin
# language: pt
@frontend @login @smoke
Funcionalidade: Login administrador
  Como pessoa administradora da aplicação
  O sistema deve permitir autenticação válida
  Para que a área administrativa seja acessada

  Cenário: Realizar login com usuário administrador válido
    Dado que existe um usuário administrador válido
    Quando o usuário administrador realiza login pelo frontend
    Então a aplicação deve exibir a área administrativa
```

Padrões adotados:

```text
A feature descreve comportamento.
O cenário possui objetivo único.
As tags identificam camada e funcionalidade.
O step não possui seletor.
O step não possui lógica extensa.
O step chama apenas um método de Flow.
```

---

<a id="page-objects-e-elements"></a>

## Page Objects e Elements

O projeto separa Page Object de Elements.

### Elements

Os Elements concentram os seletores.

Exemplo:

```javascript
export class LoginPageElements {
  static emailInput() {
    return '[data-testid="email"]';
  }
}
```

### Page Objects

Os Page Objects concentram as ações da tela.

Exemplo:

```javascript
export class LoginPage {
  static fillEmail(email) {
    cy.get(LoginPageElements.emailInput()).clearAndType(email);
  }
}
```

Benefícios:

```text
Seletores ficam centralizados.
A manutenção fica mais simples quando a tela muda.
Steps não acessam HTML diretamente.
Flows trabalham com ações de alto nível.
```

---

<a id="services-de-api"></a>

## Services de API

Os Services concentram chamadas HTTP.

Exemplo:

```javascript
export class UsersApiService {
  static createUser(user) {
    return ApiClient.post('/usuarios', user);
  }
}
```

O `ApiClient` centraliza:

```text
URL base da API
Método HTTP
Headers
Body
Query string
failOnStatusCode
Armazenamento do último response no contexto
```

Benefícios:

```text
Endpoints não ficam espalhados.
Requisições ficam reutilizáveis.
A troca de URL base fica centralizada.
A limpeza de dados reaproveita os mesmos services.
```

---

<a id="flows"></a>

## Flows

Os Flows são responsáveis por orquestrar a automação.

Exemplo de fluxo frontend:

```text
FrontendLoginFlow
```

Responsabilidades:

```text
Criar administrador pela API
Guardar dados no contexto
Executar login pela interface
Validar área administrativa
```

Exemplo de fluxo API:

```text
ApiProductRegistrationFlow
```

Responsabilidades:

```text
Criar usuário administrador
Autenticar usuário
Criar produto com token
Validar response
Guardar ids para limpeza
```

A camada de Flow evita que Steps, Pages e Services fiquem com responsabilidades misturadas.

---

<a id="assertions"></a>

## Assertions

As validações foram centralizadas em duas classes principais:

```text
ApiResponseAssertions
FrontendAssertions
```

### ApiResponseAssertions

Responsabilidades:

```text
Validar status code
Validar mensagem
Validar propriedade obrigatória
Validar token de autenticação
```

### FrontendAssertions

Responsabilidades:

```text
Validar URL
Validar texto visível
Validar elemento visível
Registrar screenshot de evidência
```

---

<a id="factories-e-massa-de-dados"></a>

## Factories e massa de dados

A API ServeRest não permite e-mails e nomes de produto duplicados em determinados fluxos.

Por esse motivo, o projeto gera massa dinâmica.

Classes utilizadas:

```text
UserFactory
ProductFactory
StringUtils
```

Exemplo de e-mail gerado:

```text
admin.automacao.171000000000012345@teste.com
```

Exemplo de produto gerado:

```text
Produto Automacao 171000000000012345
```

Benefícios:

```text
Reduz conflito entre execuções.
Permite rodar testes repetidas vezes.
Facilita execução local e em pipeline.
Evita dependência de massa fixa.
```

---

<a id="contexto-do-cenario"></a>

## Contexto do cenário

O contexto do cenário é mantido pela classe:

```text
ScenarioDataContext
```

Essa classe guarda dados temporários durante o cenário.

Exemplos:

```text
createdUser
createdUserId
authorizationToken
productPayload
createdProductId
lastApiResponse
```

O contexto é limpo antes e depois de cada cenário pelos hooks.

---

<a id="hooks-e-limpeza-de-dados"></a>

## Hooks e limpeza de dados

Arquivo:

```text
cypress/e2e/step_definitions/hooks/test-lifecycle-hooks.js
```

Responsabilidades:

```text
Limpar contexto antes de cada cenário.
Excluir produto criado quando houver id e token.
Excluir usuário criado quando houver id.
Buscar usuário por e-mail quando o cadastro tiver sido feito pelo frontend.
Limpar contexto ao final do cenário.
```

A limpeza usa chamadas diretas na API para manter o ambiente mais estável.

Essa abordagem reduz dependência entre cenários e evita acúmulo de massa de teste no ServeRest.

---

<a id="comandos-disponiveis"></a>

## Comandos disponíveis

Os scripts estão definidos em:

```text
package.json
```

### Instalar dependências

```powershell
npm install
```

### Verificar binário do Cypress

```powershell
npm run cy:verify
```

### Abrir Cypress em modo interativo

```powershell
npm run cy:open
```

### Executar todos os testes

```powershell
npm test
```

### Executar todos os testes no Chrome

```powershell
npm run cy:run:chrome
```

### Executar todos os testes em modo headed

```powershell
npm run cy:run:headed
```

### Limpar artefatos

```powershell
npm run clean:artifacts
```

### Executar com relatório HTML

```powershell
npm run test:report
```

### Abrir relatório HTML

```powershell
npm run report:open
```

---

<a id="execucao-local"></a>

## Execução local

### Primeira execução recomendada

```powershell
npm install
npm run cy:verify
npm run test:report
npm run report:open
```

### Execução em modo interativo

```powershell
npm run cy:open
```

O modo interativo é útil para:

```text
Depurar seletores.
Acompanhar fluxo visualmente.
Executar cenários isolados.
Investigar falhas.
```

### Execução em modo headless

```powershell
npm test
```

O modo headless é o mais próximo do pipeline.

---

<a id="execucao-por-tags"></a>

## Execução por tags

Os cenários possuem tags por camada e funcionalidade.

Tags de camada:

```text
@frontend
@api
```

Tags funcionais:

```text
@login
@usuarios
@produtos
@smoke
```

### Executar somente frontend

```powershell
npm run test:frontend
```

Equivalente:

```powershell
npx cypress run --browser chrome --env tags=@frontend
```

### Executar somente API

```powershell
npm run test:api
```

Equivalente:

```powershell
npx cypress run --browser chrome --env tags=@api
```

### Executar smoke

```powershell
npm run test:smoke
```

### Executar login

```powershell
npm run test:login
```

### Executar usuários

```powershell
npm run test:usuarios
```

### Executar produtos

```powershell
npm run test:produtos
```

### Executar combinação de tags

Exemplo para frontend e smoke:

```powershell
npx cypress run --env "tags=@frontend and @smoke"
```

Exemplo para API e produtos:

```powershell
npx cypress run --env "tags=@api and @produtos"
```

Exemplo para ignorar uma tag:

```powershell
npx cypress run --env "tags=not @frontend"
```

---

<a id="evidencias-screenshots-videos-e-relatorio"></a>

## Evidências: screenshots, vídeos e relatório

O Cypress gera evidências automaticamente durante a execução.

### Screenshots

Pasta:

```text
cypress/screenshots
```

Configuração:

```javascript
screenshotOnRunFailure: true
```

Comportamento:

```text
Em execução via cypress run, o Cypress gera screenshot automaticamente quando um teste falha.
O projeto também registra screenshots manuais em validações de sucesso no frontend.
```

### Vídeos

Pasta:

```text
cypress/videos
```

Configuração:

```javascript
video: true
```

Comportamento:

```text
Em execução via cypress run, o Cypress grava vídeo por spec executada.
```

### Relatório HTML

Pasta:

```text
cypress/reports/html
```

Comando de geração:

```powershell
npm run test:report
```

Comando para abrir:

```powershell
npm run report:open
```

---

<a id="relatorio-html"></a>

## Relatório HTML

O relatório é gerado por:

```text
relatório HTML próprio
```

Configuração no `cypress.config.js`:

```javascript
relatório HTML próprio gerado por scripts/generate-html-report.js
reporterOptions: {
  reportDir: 'cypress/reports/html',
  charts: true,
  reportPageTitle: 'ServeRest Cypress Tests',
  embeddedScreenshots: true,
  inlineAssets: true,
  saveAllAttempts: false,
  overwrite: true,
  html: true,
  json: true
}
```

Saídas esperadas após execução:

```text
cypress/reports/html/index.html
cypress/videos
cypress/screenshots
cypress/reports/cucumber/cucumber-report.json
cypress/reports/cucumber/messages.ndjson
```

---

<a id="pipeline-github-actions"></a>

## Pipeline GitHub Actions

O projeto contém pipeline em:

```text
.github/workflows/cypress.yml
```

Fluxo da pipeline:

```text
Checkout do repositório
Configuração do Node.js 20
Instalação das dependências com npm ci
Verificação do binário Cypress
Execução dos testes
Upload dos vídeos
Upload dos screenshots
Upload do relatório HTML
```

### Execução manual

O pipeline possui:

```yaml
workflow_dispatch:
```

Isso permite executar a pipeline manualmente pelo GitHub Actions.

### Artefatos publicados

A pipeline publica:

```text
cypress-videos
cypress-screenshots
cypress-html-report
```

---

<a id="padrao-de-commits"></a>

## Padrão de commits

O projeto recomenda commits pequenos e descritivos.

Exemplos:

```text
chore: criar estrutura base do projeto cypress
feat: adicionar cenarios bdd de frontend
feat: adicionar cenarios bdd de api
feat: implementar page objects do frontend
feat: implementar services de api
feat: adicionar relatorio html e evidencias
ci: adicionar pipeline do github actions
docs: detalhar instalacao e execucao no readme
```

Boas práticas:

```text
Evitar commits grandes com muitas responsabilidades.
Separar estrutura, cenários, implementação e documentação.
Manter mensagens objetivas.
Evitar mensagens genéricas como ajuste, teste ou correção.
```

---

<a id="checklist-de-entrega"></a>

## Checklist de entrega

Antes de compartilhar o repositório, o seguinte checklist deve ser validado:

```text
O projeto está em JavaScript.
O projeto possui Cypress configurado.
O projeto possui BDD com arquivos .feature.
O projeto possui 3 cenários de frontend.
O projeto possui 3 cenários de API.
O projeto possui Page Objects para frontend.
O projeto possui Services para API.
O projeto possui Flows.
O projeto possui Assertions centralizadas.
O projeto possui massa dinâmica.
O projeto possui limpeza de dados.
O projeto gera vídeos.
O projeto gera screenshots.
O projeto gera relatório HTML.
O README explica instalação do zero.
O README explica execução local.
O README explica execução por tags.
O README explica estrutura e arquitetura.
O pipeline GitHub Actions está presente.
O .gitignore evita subir node_modules e artefatos gerados.
```

Comando final recomendado antes do envio:

```powershell
npm install
npm run test:report
npm run report:open
```

---

<a id="troubleshooting"></a>

## Troubleshooting

### `npm install` demora muito ou apresenta timeout

A primeira instalação pode demorar alguns minutos, porque o npm baixa as dependências do projeto e também o binário do Cypress.

Se aparecer `ETIMEDOUT`, a instalação deve ser interrompida e analisada com mais detalhe.

Primeiro, deve-se validar o registry:

```powershell
npm config get registry
```

O retorno esperado é:

```text
https://registry.npmjs.org/
```

Se o retorno for diferente, deve-se ajustar:

```powershell
npm config set registry https://registry.npmjs.org/
```

Depois, deve-se procurar se existe algum endereço interno gravado no projeto ou na instalação parcial.

No Git Bash:

```bash
grep -R "registry-corporativo\|registry-interno" package.json package-lock.json .npmrc 2>/dev/null
```

No PowerShell:

```powershell
Select-String -Path package-lock.json,package.json,.npmrc -Pattern "registry-corporativo","registry-interno" -ErrorAction SilentlyContinue
```

Se aparecer um endereço interno dentro do `package-lock.json`, o lockfile deve ser recriado na máquina local com o registry público:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
npm cache verify
npm install --registry=https://registry.npmjs.org/
```

No Git Bash:

```bash
rm -rf node_modules
rm -f package-lock.json
npm cache verify
npm install --registry=https://registry.npmjs.org/
```

Após a instalação, deve-se validar se o novo `package-lock.json` não possui endereço interno:

```bash
grep -R "registry-corporativo\|registry-interno" package-lock.json
```

Quando os comandos não retornarem nada, o `package-lock.json` está adequado para versionamento.

### `npm install` cria `node_modules` com pastas vazias

Esse comportamento normalmente indica instalação interrompida, timeout de rede ou cache parcial.

A correção recomendada é limpar a instalação parcial e instalar novamente:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
npm cache verify
npm install --foreground-scripts --verbose
```

O parâmetro `--verbose` ajuda a identificar se o problema está em timeout, proxy, download do Cypress ou resolução de pacote.

### Cypress não é reconhecido como comando

O projeto não depende de Cypress global. Portanto, não é necessário executar `cypress open` diretamente.

A forma correta é executar pelo script do projeto:

```powershell
npm run cy:verify
npm run cy:open
```

Ou pelo `npx`:

```powershell
npx cypress verify
npx cypress open
```

Se ainda aparecer que `cypress` não é reconhecido, a instalação das dependências não foi concluída corretamente. Nesse caso, deve-se remover `node_modules` e executar `npm install` novamente.

### Cypress não abre

Validar binário:

```powershell
npm run cy:verify
```

Limpar cache do Cypress quando necessário:

```powershell
npx cypress cache clear
npm install
npm run cy:verify
```

### Chrome não é encontrado

Validar instalação do Chrome:

```powershell
where chrome
```

Executar sem definir browser específico:

```powershell
npx cypress run
```

Ou abrir interativo:

```powershell
npm run cy:open
```

### Teste de frontend falha por instabilidade de tela

Ações sugeridas:

```text
Executar em modo headed para observar o comportamento.
Validar se a aplicação ServeRest está online.
Validar se os data-testid continuam iguais.
Conferir screenshots e vídeo da execução.
```

Comando útil:

```powershell
npm run cy:run:headed
```

### Teste de API retorna conflito de cadastro

O projeto gera massa dinâmica, mas a API pública pode manter dados temporários por algum tempo.

Ações sugeridas:

```text
Executar novamente.
Validar se a massa contém timestamp no e-mail e nome do produto.
Validar se a limpeza de dados executou no hook After.
```

### Relatório HTML não abre

Gerar relatório antes de abrir:

```powershell
npm run test:report
npm run report:open
```

Verificar se existe o arquivo:

```text
cypress/reports/html/index.html
```

### Execução por tag não encontra cenários

Validar se a tag existe no arquivo `.feature`.

Exemplo:

```gherkin
@frontend @login @smoke
```

Executar:

```powershell
npx cypress run --env tags=@frontend
```

### Screenshots não aparecem

O Cypress gera screenshot automático em falha durante `cypress run`.

Para sucesso, o projeto registra screenshots manualmente nos fluxos de frontend.

Pasta esperada:

```text
cypress/screenshots
```

### Vídeos não aparecem

Vídeos são gerados durante `cypress run`.

Pasta esperada:

```text
cypress/videos
```

Verificar se a configuração está ativa:

```javascript
video: true
```

### Pipeline falha no `npm ci`

O comando `npm ci` exige `package-lock.json` versionado.

Caso o repositório ainda não tenha `package-lock.json`, deve-se executar localmente:

```powershell
npm install
```

Depois disso, o arquivo `package-lock.json` deve ser commitado.

---

<a id="consideracoes-finais"></a>

## Considerações finais

O projeto foi estruturado para demonstrar domínio de Cypress sem criar complexidade desnecessária para o escopo do desafio.

A solução utiliza JavaScript para manter a execução simples na máquina do avaliador, mas preserva boas práticas de arquitetura, legibilidade, reuso e manutenção.

A separação entre Features, Step Definitions, Flows, Page Objects, Elements, Services, Assertions, Factories e Hooks permite que novos cenários sejam adicionados com baixo acoplamento.

A geração de vídeos, screenshots e relatório HTML facilita análise de falhas e torna a entrega mais completa para avaliação técnica.
