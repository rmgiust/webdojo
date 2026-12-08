// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import 'cypress-real-events' // Importa o plugin cypress-real-events para simular eventos reais do usuário, como hover, click, etc. Esse plugin é necessário para simular o hover no Cypress, pois ele não possui uma função nativa para isso.

Cypress.Commands.add('start', () => {
    cy.viewport(1449, 900)
    cy.visit('http://localhost:3000')
})

Cypress.Commands.add('submitLoginForm', (email, senha) => {
    cy.get('#email').type(email)
    cy.get('#password').type(senha)

    cy.contains('button', 'Entrar').click()
})

// Com essa função podemos navegar para qualquer página do sistema, basta passar o nome do botão e o título da página que queremos ir   
Cypress.Commands.add('goTo', (buttonName, pageTitle) => {
    cy.contains('button', buttonName) // Você pode usar parent() até chegar no botao ou usar button, aonde ele conseguira ler o texto Formulários mesmo sendo filho
        .should('be.visible')
        .click()

    cy.contains('h1', pageTitle)
        .should('be.visible')
})
// Helper 
// Para testes em que o usuário é o mesmo, podemos criar um comando para logar o usuário, assim não precisamos repetir o código de login em cada teste, e caso o login mude, basta alterar o comando e todos os testes que usam esse comando serão atualizados automaticamente.
Cypress.Commands.add('login', ()=> {
    cy.start()
    cy.submitLoginForm('papito@webdojo.com', 'katana123')
})