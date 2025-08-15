class ContactPage {
    visit() {
        cy.visit('https://jupiter.cloud.planittesting.com/#/')
        cy.contains('Contact').click()
    }

    submitEmptyForm() {
        cy.contains('Submit').click()
    }

    fillForm(forename, email, message) {
        cy.get('#forename').type(forename)
        cy.get('#email').type(email)
        cy.get('#message').type(message)
    }

    submitForm() {
        cy.contains('Submit').click()
    }

    checkSuccess(forename) {
        cy.contains(`Thanks ${forename}, we appreciate your feedback.`).should('be.visible')
    }
}

export default new ContactPage()
