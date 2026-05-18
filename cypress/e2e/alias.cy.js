describe('Alias Practice', () => {

  it('Using Alias', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]')
      .as('usernameField')

    cy.get('@usernameField')
      .type('standard_user')

  })

})