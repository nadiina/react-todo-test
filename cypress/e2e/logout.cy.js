describe('Logout Flow', () => {
    const uniqueUsername = `logout_user_${Date.now()}`;
    const password = 'password123';

    before(() => {
        cy.visit('/register');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="email"]').type(`${uniqueUsername}@example.com`);
        cy.get('input[name="password"]').type(password);
        cy.contains('button', 'Зареєструватися').click();

        // ВАЖЛИВО: Чекаємо завершення реєстрації (переходу з форми)
        cy.url().should('not.include', '/register');
    });

    beforeEach(() => {
        cy.visit('/login');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="password"]').type(password);
        cy.contains('button', 'Увійти').click();
        cy.url().should('include', '/todo');
    });

    it('should logout user and redirect to login', () => {
        cy.contains('button', 'Вихід').click();

        cy.contains('button', 'Вихід').should('not.exist');
        cy.contains('Вхід').should('be.visible');

        cy.visit('/todo');
        cy.url().should('include', '/login');
    });
});