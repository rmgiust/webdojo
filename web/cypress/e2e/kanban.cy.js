describe('Kanban board', () => {
    it('Deve mover uma tarefa de Todo para Done e atualizar o board', () => {
        /* cy.start()
        cy.submitLoginForm("papito@webdojo.com", "katana123") */
        cy.login()
        cy.contains('Kanban').click()

        const dataTransfer = new DataTransfer() // Objeto/recurso nativo do JS que simula o drag and drop

        cy.contains('div[draggable=true]', 'Documentar API') // Sempre que não tiver ID, busque o atributo e o elemento texto em seguida como nessa função
            .trigger('dragstart', { dataTransfer }) // Inicia o drag and drop que simula o clique e arraste do mouse

        cy.get('.column-done')
            .trigger('drop', { dataTransfer }) // Solta o elemento na coluna Done
            .find('h3') // Seleciona o título da coluna Done
            .should('have.text', 'Done (4)')

        cy.get('.column-done') // Valida que o texto da coluna Done foi atualizado
            .and('include.text', 'Documentar API')
            .and('include.text', 'Criar documentação da API com Swagger') // Valida que o texto da coluna Done foi atualizado
    })
})