describe('suite', () => {

  // Test Case 1:
  it('Test Case 1', () => {
    cy.visit('https://jupiter.cloud.planittesting.com/#/')

    // From the home page go to contact page
    cy.contains('Contact').click()

    // Click submit button
    cy.contains('Submit').click()

    // Verify error messages
    cy.contains("We welcome your feedback - but we won't get it unless you complete the form correctly.").should('be.visible')
    cy.contains('Forename is required').should('be.visible')
    cy.contains('Email is required').should('be.visible')
    cy.contains('Message is required').should('be.visible')

    // Populate mandatory fields
    cy.get('#forename').type('Naz')
    cy.get('#email').type('naz.rezah@gmail.com')
    cy.get('#message').type('This is a test')

    // Click Submit
    cy.contains('Submit').click()

    // Validate errors are gone
    cy.contains('Thanks Naz, we appreciate your feedback.').should('be.visible')
  })



  // Test Case 2 - repeated 5 times

  it('Test Case 2', () => {})



  for (let i = 1; i <= 5; i++) {
    it(`Test Case 2 - Run #${i}`, () => {
      cy.visit('https://jupiter.cloud.planittesting.com/#/')

      // From the home page go to contact page
      cy.contains('Contact').click()

      // Populate mandatory fields
      cy.get('#forename').type('Naz')
      cy.get('#email').type('naz.rezah@gmail.com')
      cy.get('#message').type('This is a test')

      // Click Submit
      cy.contains('Submit').click()

      // Validate success message is visible
      cy.contains('Thanks Naz, we appreciate your feedback.').should('be.visible')
      cy.wait(2000);
    })
  }


  //Test Case 3

  it('Test Case 3', () => {
    cy.visit('https://jupiter.cloud.planittesting.com/#/shop')

    // Stuffed Frog
    for (let i = 0; i < 2; i++) {
      cy.get('#product-2 .btn.btn-success').click();
    }

    // Fluffy Bunny
    for (let i = 0; i < 5; i++) {
      cy.get('#product-4 .btn.btn-success').click();
    }

    // Valentino Bear
    for (let i = 0; i < 3; i++) {
      cy.get('#product-7 .btn.btn-success').click();
    }

    //Go to the cart page
    cy.get('#nav-cart').click();

    cy.wait(3000);


    //Verify the subtotal for each product is correct

    //check for Stuffed Frog Quantity
    cy.contains('tr', 'Stuffed Frog')
      .find('input.input-mini')
      .invoke('val')
      .should('eq', '2');


    //check for Fluffy Bunny Quantity
    cy.contains('tr', 'Fluffy Bunny')
      .find('input.input-mini')
      .invoke('val')
      .should('eq', '5');


    //check for Valentine Bear Quantity
    cy.contains('tr', 'Valentine Bear')
      .find('input.input-mini')
      .invoke('val')
      .should('eq', '3');

    //Verify the price for each product

    cy.contains('tr', 'Stuffed Frog')
      .then(($row) => {
        // get the price text and convert to number
        const priceText = $row.find('td.ng-binding').eq(1).text();  // second td is price
        const price = parseFloat(priceText.replace('$', ''));

        // get the quantity value
        const quantity = parseInt($row.find('input.input-mini').val());

        // calculate total
        const total = price * quantity;

        // log or assert
        cy.log('Total price for Stuffed Frog: $' + total.toFixed(2));

        // Example assertion if expected total is known
        expect(total).to.eq(21.98);
      });

    cy.contains('tr', 'Fluffy Bunny')
      .then(($row) => {
        // get the price text and convert to number
        const priceText = $row.find('td.ng-binding').eq(1).text();  // second td is price
        const price = parseFloat(priceText.replace('$', ''));

        // get the quantity value
        const quantity = parseInt($row.find('input.input-mini').val());

        // calculate total
        const total = price * quantity;

        // log or assert
        cy.log('Total price for Stuffed Frog: $' + total.toFixed(2));

        // Example assertion if expected total is known
        expect(total).to.eq(49.95);
      });


    cy.contains('tr', 'Valentine Bear')
      .then(($row) => {
        // get the price text and convert to number
        const priceText = $row.find('td.ng-binding').eq(1).text();
        const price = parseFloat(priceText.replace('$', ''));

        // get the quantity value
        const quantity = parseInt($row.find('input.input-mini').val());

        // calculate total
        const total = price * quantity;

        // log or assert
        cy.log('Total price for Valentine Bear: $' + total.toFixed(2));

        // Example assertion if expected total is known
        expect(total).to.eq(44.97);
      });

        //Verify that total = sum(sub totals)


    // Get all row totals
    cy.get('tbody tr.cart-item')           // select all cart rows
      .then(($rows) => {
        let sum = 0;

        $rows.each((index, row) => {
          // the 3rd td in each row has the total for that row
          const rowTotalText = Cypress.$(row).find('td.ng-binding').eq(2).text();
          const rowTotal = parseFloat(rowTotalText.replace('$', ''));
          sum += rowTotal;
        });


        // Assert sum equals expected total
        expect(sum).to.eq(116.90);

      });




  })
})






