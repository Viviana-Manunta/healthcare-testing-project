Cypress.Commands.add('login', (username, password) => {
  cy.get('#username').type(username, { delay: 100 })
  cy.get('#password').type(password, { delay: 100 })
  cy.get('button[type="submit"]').click()
})

Cypress.Commands.add('register', (user) => {
  //fill personal information
  cy.get('input[placeholder="First Name"]').type(user.firstName)
  cy.get('input[placeholder="Last Name"]').type(user.lastName)
  cy.get('textarea').type(user.address)

  cy.get('input[type="email"]').type(user.email)
  cy.get('input[type="tel"]').type(user.phone)

  cy.get(`input[value="${user.gender}"]`).check()
  cy.get('#checkbox1').check()

  cy.get('#Skills').select(user.skill)

  cy.get('#countries').select("Select Country")

  cy.get('.select2-selection').click()
  cy.get('.select2-search__field').type(`${user.country}{enter}`)
  cy.get('body').click(0, 0) // select2 dropdown requires manual close to avoid overlay blocking elements

  cy.get('#yearbox').select(user.year)
  cy.get('select[placeholder="Month"]').select(user.month)
  cy.get('#daybox').select(user.day)

  cy.get('#firstpassword').type(user.password)
  cy.get('#secondpassword').type(user.password)
  //submit form
  cy.get('#submitbtn').click()
})
