describe('Login', () => {
  it('Deve logar com sucesso', () => {
    /* cy.start()
    cy.submitLoginForm('papito@webdojo.com', 'katana123') */
    cy.login()
    cy.get('[data-cy="user-name"]')
      .should('be.visible')
      .and('have.text', 'Fernando Papito')

    cy.get('[data-cy="welcome-message"]')
      .should('be.visible')
      .and('have.text', 'Olá QA, esse é o seu Dojo para aprender Automação de Testes.')
  })

  it('Não deve logar com senha inválida', () => {
    cy.start()
    cy.submitLoginForm('papito@webdojo.com', 'katana1231')

    cy.contains('Acesso negado! Tente novamente.')
      .should('be.visible')
  })

  it('Não deve logar com e-mail inválido', () => {
    // Não colocado cy.login pois o login é feito com e-mail inválido, então não podemos usar o comando de login que já tem o e-mail correto.
    cy.visit('http://localhost:3000')
    cy.submitLoginForm('papito2@webdojo.com', 'katana123')
    cy.contains('button', 'Entrar').click()
    cy.contains('Acesso negado! Tente novamente.')
      .should('be.visible')
  })
})

