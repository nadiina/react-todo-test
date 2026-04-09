describe('About Page', () => {
    it('should render all static content correctly', () => {
        cy.visit('/about');

        cy.get('h1').contains('Smart To-Do Client').should('be.visible');
        cy.contains('Сучасний веб-додаток для організації вашого часу.').should('be.visible');

        cy.get('h3').contains('Керування завданнями').should('be.visible');
        cy.contains('Створюйте нові задачі, відстежуйте їх статус виконання та видаляйте неактуальні.').should('be.visible');

        cy.get('h3').contains('Безпечний доступ').should('be.visible');
        cy.contains('Повноцінна система реєстрації та авторизації.').should('be.visible');
    });

    it('should be accessible without authentication', () => {
        cy.clearLocalStorage();
        cy.visit('/about');
        cy.url().should('include', '/about');
        cy.get('h1').contains('Smart To-Do Client').should('be.visible');
    });
});