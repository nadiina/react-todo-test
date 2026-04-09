describe('Navigation and Routing', () => {
    it('should navigate to About page', () => {
        cy.visit('/');
        cy.contains('Про додаток').click();
        cy.url().should('include', '/about');
        cy.contains('Smart To-Do Client').should('be.visible');
    });

    it('should protect private routes', () => {
        cy.clearLocalStorage();

        cy.visit('/todo');
        cy.url().should('include', '/login');

        cy.visit('/profile');
        cy.url().should('include', '/login');
    });
});