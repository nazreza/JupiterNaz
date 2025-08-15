class CartPage {
  checkQuantity(product, expectedQty) {
    cy.contains('tr', product)
      .find('input.input-mini')
      .invoke('val')
      .should('eq', expectedQty.toString())
  }

  checkRowTotal(product, expectedTotal) {
    cy.contains('tr', product).then($row => {
      const price = parseFloat($row.find('td.ng-binding').eq(1).text().replace('$',''))
      const qty = parseInt($row.find('input.input-mini').val())
      const total = price * qty
      expect(total).to.eq(expectedTotal)
    })
  }

  checkCartTotal(expectedTotal) {
    cy.get('tbody tr.cart-item').then($rows => {
      let sum = 0
      $rows.each((i, row) => {
        const rowTotal = parseFloat(Cypress.$(row).find('td.ng-binding').eq(2).text().replace('$',''))
        sum += rowTotal
      })
      expect(sum).to.eq(expectedTotal)
    })
  }
}

export default new CartPage()
