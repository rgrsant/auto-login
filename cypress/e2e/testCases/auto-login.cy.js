/// <reference types="cypress" />

describe('Login', function () {
    it('Login Page should be displayed', function () {
        cy.visit('google.com/login')
// Colocar a URL da página de login que você deseja automatizar.
        cy.url().should('include', '/login')
// Colocar o que vem após a URL. Exemplo: '/login'
        cy.get('#email').type('')
// Colocar o e-mail da conta em type.
        cy.get('#password').type('')
// Colocar a senha da conta em type.
        cy.get('#login').click()
// Função para clicar no botão de ''Entrar''. Inspecione a página e veja qual é a ID do botão de login.
    })
});
