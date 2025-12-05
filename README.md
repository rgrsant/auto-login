# Automação de Login utilizando Cypress

Este repositório contém testes automatizados de login utilizando Cypress para testes end-to-end (E2E).

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- npm (geralmente vem com o Node.js)

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositório>
```

2. Navegue até o diretório do projeto:
```bash
cd "Automação de Login utilizando Cypress"
```

3. Instale as dependências:
```bash
npm install
```

## ⚙️ Configuração do Teste de Login

Antes de executar os testes, é necessário configurar o arquivo `cypress/e2e/testCases/auto-login.cy.js` seguindo os passos abaixo:

### Passo 1: Configurar a URL da página de login
Na linha 5, substitua `'google.com/login'` pela URL da página de login que você deseja automatizar:
```javascript
cy.visit('sua-url-aqui/login')
```

### Passo 2: Verificar a URL após o carregamento
Na linha 7, ajuste o caminho que vem após a URL base. Por exemplo, se sua URL é `https://exemplo.com/login`, mantenha `'/login'`:
```javascript
cy.url().should('include', '/login')
```

### Passo 3: Configurar o campo de e-mail
Na linha 9, adicione o e-mail da conta no campo `type('')`:
```javascript
cy.get('#email').type('seu-email@exemplo.com')
```
**Importante:** Verifique qual é o seletor correto do campo de e-mail na página (pode ser `#email`, `.email`, `[name="email"]`, etc.)

### Passo 4: Configurar o campo de senha
Na linha 11, adicione a senha da conta no campo `type('')`:
```javascript
cy.get('#password').type('sua-senha-aqui')
```
**Importante:** Verifique qual é o seletor correto do campo de senha na página (pode ser `#password`, `.password`, `[name="password"]`, etc.)

### Passo 5: Configurar o botão de login
Na linha 13, verifique se o seletor do botão de login está correto:
```javascript
cy.get('#login').click()
```
**Importante:** Inspecione a página e identifique qual é a ID, classe ou seletor do botão de "Entrar". Pode ser necessário alterar `#login` para outro seletor como `.btn-login`, `[type="submit"]`, etc.

## 🧪 Como Executar os Testes

1. Abra o terminal no diretório do projeto

2. Execute o comando para abrir o Cypress:
```bash
npx cypress open
```

3. Na interface do Cypress que será aberta:
   - Selecione **E2E Testing**
   - Escolha o navegador de sua preferência (Chrome, Edge, Firefox, etc.)
   - Navegue até a pasta `e2e/testCases`
   - Clique na spec `auto-login.cy.js` para executar o teste

## 📁 Estrutura do Projeto

```
.
├── cypress/
│   ├── e2e/
│   │   └── testCases/
│   │       └── auto-login.cy.js    # Arquivo principal do teste de login
│   ├── fixtures/
│   │   └── example.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js               # Configuração do Cypress
├── package.json                     # Dependências do projeto
└── README.md                        # Este arquivo
```

## 📝 Observações Importantes

- **Segurança:** Nunca commite credenciais reais (e-mail e senha) no repositório. Considere usar variáveis de ambiente ou arquivos de configuração que estejam no `.gitignore`
- **Seletores:** Sempre inspecione a página antes de configurar os seletores para garantir que estão corretos
- **URLs:** Certifique-se de que a URL da página de login está acessível e correta

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues ou pull requests com melhorias e correções.

## 📄 Licença

ISC



