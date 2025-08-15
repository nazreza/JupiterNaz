describe('My First Test', () => {
  it('Visits a page and checks content', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('Kitchen Sink')
  })
})
