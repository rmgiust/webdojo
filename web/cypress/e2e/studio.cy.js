describe('Studio', () => {
  it('Exemplo do Cypress Studio', () => {
  /*cy.get('#email').type('papito@webdojo.com');
    cy.get('#password').type('katana123');
    cy.contains('button', 'Entrar').click(); */
    cy.visit('http://localhost:3000')
    cy.login()
    cy.get('[data-cy="user-name"]').should('have.text', 'Fernando Papito');
  })
})