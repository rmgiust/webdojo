describe('iFrame', () => {
    it('Deve tocar o video', () => {
        /* cy.start()
        cy.submitLoginForm("papito@webdojo.com", "katana123") */
        cy.login()
        cy.contains('Video').click()

        cy.get('iframe[title="Video Player"]') // Seleciona o iframe do video
            .should('exist')
            .its('0.contentDocument.body') // Acessa o conteúdo do iframe, que é o video.
            .then(cy.wrap) // Recurso do CY para conseguir interagir com o conteúdo do iframe, que é o video.
            .as('iFramePlayer') // Cria um alias para o iframe, que é o video.

        cy.get('@iFramePlayer')
            .find('.play-button') // Seleciona o botão de play do video.
            .click()
        
        cy.get('@iFramePlayer')
        .find('.pause-button') // Seleciona o botão de pause do video.
        .should('be.visible') // Valida que o botão de pause existe, ou seja, o video está tocando.
    })
})