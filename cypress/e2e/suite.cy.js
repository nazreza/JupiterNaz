import ContactPage from 'jupiterPlanit/cypress/e2e/ContactPage'
import ShopPage from 'jupiterPlanit/cypress/e2e/ShopPage'
import CartPage from 'jupiterPlanit/cypress/e2e/CartPage'

describe('suite', () => {

  it('Test Case 1: Contact Form validation', () => {
    ContactPage.visit()
    ContactPage.submitEmptyForm()
    ContactPage.fillForm('Naz', 'naz.rezah@gmail.com', 'This is a test')
    ContactPage.submitForm()
    ContactPage.checkSuccess('Naz')
  })

  for (let i = 1; i <= 5; i++) {
    it(`Test Case 2 - Run #${i}`, () => {
      ContactPage.visit()
      ContactPage.fillForm('Naz', 'naz.rezah@gmail.com', 'This is a test')
      ContactPage.submitForm()
      ContactPage.checkSuccess('Naz')
    })
  }

  it('Test Case 3: Shop and Cart validation', () => {
    ShopPage.visit()
    ShopPage.addProduct('product-2', 2)   // Stuffed Frog
    ShopPage.addProduct('product-4', 5)   // Fluffy Bunny
    ShopPage.addProduct('product-7', 3)   // Valentine Bear
    ShopPage.goToCart()

    CartPage.checkQuantity('Stuffed Frog', 2)
    CartPage.checkQuantity('Fluffy Bunny', 5)
    CartPage.checkQuantity('Valentine Bear', 3)

    CartPage.checkRowTotal('Stuffed Frog', 21.98)
    CartPage.checkRowTotal('Fluffy Bunny', 49.95)
    CartPage.checkRowTotal('Valentine Bear', 44.97)

    CartPage.checkCartTotal(116.90)
  })
})
