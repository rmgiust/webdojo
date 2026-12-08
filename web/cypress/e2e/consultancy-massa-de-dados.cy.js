import consultancyData from '../fixtures/consultancy.json'

describe('Formulário de Consultoria', () => {
    // Como os its tem o mesmo setup, podemos colocar o setup no beforeEach, assim não precisamos repetir o código em cada it, mas se algum it precisar de um setup diferente, podemos colocar o setup dentro do it.
    beforeEach(() => {
            cy.login()
            cy.goTo('Formulários', 'Consultoria')

            cy.fixture('consultancy').as('consultancyData') // Carrega o arquivo de fixture e atribui a uma variável para ser usada nos testes, assim não precisamos repetir o caminho do arquivo em cada teste, e caso o caminho mude, basta alterar o caminho no beforeEach e todos os testes que usam essa variável serão atualizados automaticamente.
    })

    it('Deve solicitar consultoria individual', () => { // usa function em vez de arrow function para poder acessar o this e pegar a fixture carregada no beforeEach, pois o this dentro do arrow function não aponta para o contexto do teste, mas sim para o contexto do arquivo, então não conseguimos acessar a fixture carregada no beforeEach.
        
        const consultancyForm = consultancyData.personal

        cy.get('input[placeholder="Digite seu nome completo"]').type(consultancyForm.nome)
        cy.get('input[placeholder="Digite seu email"]').type(consultancyForm.email)
        cy.get('input[placeholder="(00) 00000-0000"]')
            .type(consultancyForm.phone)
            //.should('have.value', '(11) 99999-9999') -- resolver depois a verificação

        cy.contains('label', 'Tipo de Consultoria')
            .parent()
            .find('select')
            .select(consultancyForm.consultancyType)
        // XPath::: //span[text()="Pessoa Física"]/..//input 
        /* Também é possivel localizar direto pelo label, cypress permite ler texto das classes filhas, elimnando o parent():
            cy.contains('label', 'Pessoa Jurídica') 
            .find('input')
            .click()
        */ 
       
       if (consultancyForm.personType === 'cpf') {
            cy.contains('span', 'Pessoa Física')
                .parent()       
                .find('input')
                .click()
                .should('be.checked')

            cy.contains('label', 'Pessoa Jurídica')
                .find('input')
                .should('be.not.checked')
       }

        if (consultancyForm.personType === 'cnpj') {
            cy.contains('span', 'Pessoa Jurídica')
                .parent()       
                .find('input')
                .click()
                .should('be.checked')

            cy.contains('label', 'Pessoa Jurídica')
                .find('input')
                .should('be.not.checked')
    }

        cy.contains('label', 'CPF') // Mais intuitivo localizar pelo label, pois o input não tem placeholder (Ex: input[placeholder="000.000.000-00"])
            .parent()
            .find('input')
            .type(consultancyForm.document)
            //.should('have.value', '500.378.760-07') // Garantir mascara com acentuação de cpf
        
        consultancyForm.discoveryChannels.forEach((channel) => {
            cy.contains('span', channel)
                .parent()
                .find('input')
                .check()
                .should('be.checked')
        })

        cy.get('input[type="file"]')
            .selectFile(consultancyForm.file, { force: true })

        cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
            .type(consultancyForm.desciption)

        consultancyForm.techs.forEach((tech) => {
            cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
                .type(`${tech}{enter}`)

            // garantir que a tecnologia foi add na tag, procurando diretamente dentro da div.
            cy.contains('label', 'Tecnologias')
                .parent()
                .contains('span', tech)
                .should('be.visible')
        })

        if(consultancyForm.terms === true) {
            cy.contains('label', 'termos de uso')
                .find('input')
                .check()
                .should('be.checked')
        }

        cy.contains('button', 'Enviar formulário')
            .click()
        
        cy.get('.modal', { timeout: 7000 }) 
            // Usar . localiza a classe, # localiza o id, [atributo="valor"] localiza pelo atributo, nesse caso a classe modal é usada para o modal de sucesso, então podemos localizar pelo seletor de classe.  
            // Esse teste leva mais tempo para ser executado, pois o modal de sucesso demora a aparecer, então é necessário aumentar o timeout do get para 7 segundos dentro do get, pois o timeout padrão do cypress é 4 segundos e se colocar no cypress config um timeout padrao maior todos outros testes demorarão mais para serem executados, então é melhor colocar o timeout apenas nesse teste. 
            .should('be.visible')
            .find('.modal-content')
            .should('be.visible')
            .and('have.text', 'Sua solicitação de consultoria foi enviada com sucesso! Em breve, nossa equipe entrará em contato através do email fornecido.')    
            
    })

    it('Deve solicitar consultoria in Company', () => {
        
    const consultancyForm = consultancyData.company

    cy.get('input[placeholder="Digite seu nome completo"]').type(consultancyForm.nome)
    cy.get('input[placeholder="Digite seu email"]').type(consultancyForm.email)
    cy.get('input[placeholder="(00) 00000-0000"]')
        .type(consultancyForm.phone)
        //.should('have.value', '(11) 99999-9999') -- resolver depois a verificação

    cy.contains('label', 'Tipo de Consultoria')
        .parent()
        .find('select')
        .select(consultancyForm.consultancyType)
    // XPath::: //span[text()="Pessoa Física"]/..//input 
    /* Também é possivel localizar direto pelo label, cypress permite ler texto das classes filhas, elimnando o parent():
        cy.contains('label', 'Pessoa Jurídica') 
        .find('input')
        .click()
    */ 
    
    if (consultancyForm.personType === 'cpf') {
        cy.contains('span', 'Pessoa Física')
            .parent()       
            .find('input')
            .click()
            .should('be.checked')

        cy.contains('label', 'Pessoa Jurídica')
            .find('input')
            .should('be.not.checked')
    }

    if (consultancyForm.personType === 'cnpj') {
        cy.contains('span', 'Pessoa Jurídica')
            .parent()       
            .find('input')
            .click()
            .should('be.checked')

        cy.contains('label', 'Pessoa Física')
            .find('input')
            .should('be.not.checked')
}

    cy.contains('label', 'CNPJ') // Mais intuitivo localizar pelo label, pois o input não tem placeholder (Ex: input[placeholder="00.000.000/0000-00"])
        .parent()
        .find('input')
        .type(consultancyForm.document)
        //.should('have.value', '500.378.760-07') // Garantir mascara com acentuação de cpf
    
    consultancyForm.discoveryChannels.forEach((channel) => {
        cy.contains('span', channel)
            .parent()
            .find('input')
            .check()
            .should('be.checked')
    })

    cy.get('input[type="file"]')
        .selectFile(consultancyForm.file, { force: true })

    cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
        .type(consultancyForm.desciption)

    consultancyForm.techs.forEach((tech) => {
        cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
            .type(`${tech}{enter}`)

        // garantir que a tecnologia foi add na tag, procurando diretamente dentro da div.
        cy.contains('label', 'Tecnologias')
            .parent()
            .contains('span', tech)
            .should('be.visible')
    })

    if(consultancyForm.terms === true) {
        cy.contains('label', 'termos de uso')
            .find('input')
            .check()
            .should('be.checked')
    }

    cy.contains('button', 'Enviar formulário')
        .click()
    
    cy.get('.modal', { timeout: 7000 }) 
        // Usar . localiza a classe, # localiza o id, [atributo="valor"] localiza pelo atributo, nesse caso a classe modal é usada para o modal de sucesso, então podemos localizar pelo seletor de classe.  
        // Esse teste leva mais tempo para ser executado, pois o modal de sucesso demora a aparecer, então é necessário aumentar o timeout do get para 7 segundos dentro do get, pois o timeout padrão do cypress é 4 segundos e se colocar no cypress config um timeout padrao maior todos outros testes demorarão mais para serem executados, então é melhor colocar o timeout apenas nesse teste. 
        .should('be.visible')
        .find('.modal-content')
        .should('be.visible')
        .and('have.text', 'Sua solicitação de consultoria foi enviada com sucesso! Em breve, nossa equipe entrará em contato através do email fornecido.')    
        
    })

    it('Deve verificar os campos obrigatórios', () => {
    /*  cy.start()
        cy.submitLoginForm('papito@webdojo.com', 'katana123')

        cy.goTo('Formulários', 'Consultoria') */
        
        cy.contains('button', 'Enviar formulário')
        .click()

        //label[text()="Nome Completo *"]/..//p <-- XPath para encontrar o parágrafo de erro do campo obrigatório, como há mais de um campo obrigatório, é necessário localizar o label e depois o parágrafo de erro.   
        cy.contains('label', 'Nome Completo *')
            .parent()
            .find('p')
            .should('be.visible')
            .should('have.text', 'Campo obrigatório')
            .and('have.class', 'text-red-400')
            .and('have.css', 'color', 'rgb(248, 113, 113)') // Garantir que a cor do texto é vermelha

        cy.contains('label', 'Email *')
            .parent()
            .find('p')
            .should('be.visible')
            .should('have.text', 'Campo obrigatório')
            .and('have.class', 'text-red-400')
            .and('have.css', 'color', 'rgb(248, 113, 113)') // Garantir que a cor do texto é vermelha

        cy.contains('p', 'Você precisa aceitar os termos de uso')
            .should('be.visible')
            .and('have.class', 'text-red-400')
            .and('have.css', 'color', 'rgb(248, 113, 113)') // Garantir que a cor do texto é vermelha
    })
    // Executa após cada it, independente se o teste passou ou falhou, é útil para limpar dados, fechar conexões, ou fazer validaçoes necessárias pós teste (como verificar saldo por exemplo).
    afterEach(() => {
        cy.log('Teste concluído')
    })

})