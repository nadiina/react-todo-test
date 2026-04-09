describe('Error Handling and Validation', () => {
    it('should display error on invalid login', () => {
        cy.visit('/login');
        cy.get('input[name="username"]').type(`fake_user_${Date.now()}`);
        cy.get('input[name="password"]').type('wrongpassword');
        cy.contains('button', 'Увійти').click();

        cy.contains('Невірний логін або пароль').should('be.visible');
        cy.url().should('include', '/login');
    });

    it('should display error when registering with existing data', () => {
        const sharedUsername = `shared_user_${Date.now()}`;

        cy.visit('/register');
        cy.get('input[name="username"]').type(sharedUsername);
        cy.get('input[name="email"]').type(`${sharedUsername}@example.com`);
        cy.get('input[name="password"]').type('password123');
        cy.contains('button', 'Зареєструватися').click();
        cy.url().should('not.include', '/register');

        cy.visit('/register');
        cy.get('input[name="username"]').type(sharedUsername);
        cy.get('input[name="email"]').type(`${sharedUsername}@example.com`);
        cy.get('input[name="password"]').type('password123');
        cy.contains('button', 'Зареєструватися').click();

        cy.get('.bg-red-50').should('be.visible');
    });
});