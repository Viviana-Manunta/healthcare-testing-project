describe("API - Patients", () => {

  it("GET users returns 200", () => {
    cy.request("/users")
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.be.an("array")
      })
  })

    it("POST user returns 201", () => {
        cy.request("POST", "/users", {
            name: "Laura Rossi"}).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property("name", "Laura Rossi")
        })
    })
    
    it("should display patients retrieved from API", () => {
      cy.visit("http://localhost:3000/patients.html")
      cy.contains("Leanne Graham").should("be.visible")
      cy.get("li").should("have.length.greaterThan", 0)
    })
})
