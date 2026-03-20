describe('Patient login test - negative scenarios', () => {
    afterEach(() => {
        cy.wait(500)
    })

    it('should show error with incorrect password', () => {
      cy.visit('/login')
      cy.login('tomsmith', 'wrongpassword!')
      cy.contains('Your username is invalid!').should('be.visible')
    })
  
    it('should show error when username is missing', () => {
        cy.visit('/login')
        cy.get('#password').type('SuperSecretPassword!', {delay: 100})
        cy.get('button[type="submit"]').click()
        cy.contains('Your username is invalid!').should('be.visible')
    })

    it('should show error when password is missing', () => {
        cy.visit('/login')

        cy.get('#username').type('tomsmith', { delay: 100 })
        cy.get('button[type="submit"]').click()

        cy.contains('Your password is invalid!').should('be.visible')
    })
})