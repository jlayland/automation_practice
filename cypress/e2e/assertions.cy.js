/// <reference types= "cypress" />

it('making assertions', () => {

    cy.visit('/board/1')

    //cy.get('[data-testid="create-list"]')
       // .click()

    cy.get('[data-testid="add-list-input"]').click()
        .type('hot dogs{enter}')

    cy.get('[data-testid="new-card"]').click()
    cy.get('[data-testid="new-card-input"]')
        .click()
        .type('buns{enter}')

    // cy.get('[data-testid="new-card"]').click()
    cy.get('[data-testid="new-card-input"]')
        .click()
        .type('milk{enter}')

    cy.get('[data-testid="new-card-input"]')
        .click()
        .type('Chicken nuggets{enter}')


});
