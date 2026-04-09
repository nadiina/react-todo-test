describe('Authentication Flow', () => {
    const uniqueUsername = `auth_user_${Date.now()}`;
    const password = 'password123';

    it('should register a new user successfully', () => {
        cy.visit('/register');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="email"]').type(`${uniqueUsername}@example.com`);
        cy.get('input[name="password"]').type(password);
        cy.contains('button', 'Зареєструватися').click();
        cy.url().should('not.include', '/register');
    });

    it('should login an existing user', () => {
        cy.visit('/login');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="password"]').type(password);
        cy.contains('button', 'Увійти').click();
        cy.url().should('include', '/todo');
        cy.contains('Мій список справ').should('be.visible');
    });
});