// Não existe função nativa para Hover no Cypress, então você instala o plugin "npm install cypress-real-events" para simular o usuário passando o mouse em cima do elemento, e depois importa o plugin no arquivo de suporte "import 'cypress-real-events/support';" para poder usar a função realHover().
  it("Deve exibir o texto ao passar o mouse em cima do link do Instagram", () => {
    /* cy.start()
    cy.submitLoginForm("papito@webdojo.com", "katana123") */
    cy.login()
    cy.contains('Isso é Mouseover!').should('not.exist')
    cy.get('[data-cy="instagram-link"]').realHover()
    cy.contains('Isso é Mouseover!').should('exist')
  })