describe('Patient login test - positive scenarios', () => {
  it('should login with valid credentials', () => {

    cy.visit('/login')
    cy.login('tomsmith', 'SuperSecretPassword!')

    cy.url().should('include', '/secure')
    cy.contains('You logged into a secure area!').should('be.visible')
  })
})