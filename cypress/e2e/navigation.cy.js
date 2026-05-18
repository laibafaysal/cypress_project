describe('Navigation Tests', () => {

  beforeEach(() => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]').type('standard_user')

    cy.get('[data-test="password"]').type('secret_sauce')

    cy.get('[data-test="login-button"]').click()

  })



  it('Navigation Test 1 - Open Menu', () => {

    cy.get('#react-burger-menu-btn').click()

    cy.get('.bm-menu')
      .should('be.visible')

  })



  it('Navigation Test 2 - Visit Different Pages', () => {

    cy.url().should('include', 'inventory')

    cy.get('.inventory_item_name').first().click()

    cy.url().should('include', 'inventory-item')

  })

})