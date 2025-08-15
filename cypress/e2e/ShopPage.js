class ShopPage {
  visit() {
    cy.visit('https://jupiter.cloud.planittesting.com/#/shop')
  }

  addProduct(id, times) {
    for (let i = 0; i < times; i++) {
      cy.get(`#${id} .btn.btn-success`).click()
    }
  }

  goToCart() {
    cy.get('#nav-cart').click()
  }
}

export default new ShopPage()
