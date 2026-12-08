/* Esse teste valida o attributo (attr) do link do Instagram, 
que é o target="_blank", que faz com que o link abra em uma nova 
guia/janela. No cypress não é possível validar se o link abriu em 
uma nova guia/janela, mas podemos validar o atributo do link que 
faz com que ele abra em uma nova guia/janela.*/
describe('Links abrindo nova guia/janela', () => {
  it('Validando o atributo do link do Instagram', () => {
    cy.start()
    cy.submitLoginForm("papito@webdojo.com", "katana123")

    cy.get('[data-cy="instagram-link"]')
        .should('have.attr', 'target', '_blank')
  })
/* Truque para conseguir clicar em algum link sem abrir outra aba
para poder interagir com o conteúdo da página de destino, 
removendo o target="_blank" do link.
*/  
  it.only('Acessa o link de termos e uso removendo o target _blank', () => {
    /* cy.start()
    cy.submitLoginForm("papito@webdojo.com", "katana123") */
    cy.login()

    cy.contains('Formulários').click()
    cy.contains('a', 'termos de uso')
        .invoke('removeAttr', 'target') // Essa função remove o attributo target do link, que é o que faz com que ele abra em uma nova guia/janela.
        .click()

    cy.contains('Ao acessar e usar nossos serviços, você concorda em cumprir estes termos de uso. Se você não concordar com algum aspecto destes termos, não utilize nossos serviços.')
        .should('be.visible')
  })
})

