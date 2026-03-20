describe('Patient registration - Positive Scenarios', () => {

  it('should register patient with valid data', () => {

    cy.visit('/Register.html')

    const user = {
      firstName: 'Mario',
      lastName: 'Rossi',
      address: 'Via Roma 123',
      email: 'mario.rossi@test.com',
      phone: '1234567890',
      gender: 'Male',
      skill: 'Java',
      country: 'Italy',
      year: '1990',
      month: 'May',
      day: '10',
      password: 'Password123!'
    }

    cy.register(user)
  })

})