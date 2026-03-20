describe('Patient registration - Negative Scenarios', () => {
    afterEach(() => {
        cy.wait(500)
    })

    it('should show error when last name is missing', () => {

        cy.visit('/Register.html')

        cy.get('input[placeholder="First Name"]').type('Mario')
        
        // leave last Name empty 

        cy.get('input[type="email"]').type('mario@test.com')

        cy.get('#submitbtn').click()

        cy.get('input[placeholder="Last Name"]')
            .then(($input) => {
            expect($input[0].checkValidity()).to.be.false
        })
    })

    it('should show error with invalid email', () => {

        cy.visit('/Register.html')

        cy.get('input[placeholder="First Name"]').type('Mario')
        cy.get('input[placeholder="Last Name"]').type('Rossi')

        cy.get('input[type="email"]').type('invalid-email')

        cy.get('#submitbtn').click()

        // HTML5 validation
        cy.get('input[type="email"]')
            .then(($input) => {
            expect($input[0].checkValidity()).to.be.false
        })
    })

})
