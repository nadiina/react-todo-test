describe('Login Page', () => {
    const validUsername = `test_login_${Date.now()}`;
    const validPassword = 'password123';

    before(() => {
        cy.visit('/register');
        cy.get('input[name="username"]').type(validUsername);
        cy.get('input[name="email"]').type(`${validUsername}@example.com`);
        cy.get('input[name="password"]').type(validPassword);
        cy.contains('button', 'Зареєструватися').click();
        cy.url().should('not.include', '/register');
    });

    beforeEach(() => {
        cy.clearLocalStorage();
        cy.visit('/login');
    });

    it('should display error message on invalid credentials', () => {
        cy.get('input[id="username"]').type('wronguser_123');
        cy.get('input[id="password"]').type('wrongpassword');
        cy.contains('button', 'Увійти').click();

        cy.contains('Невірний логін або пароль').should('be.visible');
        cy.url().should('include', '/login');
    });

    it('should successfully log in with valid credentials', () => {
        cy.get('input[id="username"]').type(validUsername);
        cy.get('input[id="password"]').type(validPassword);
        cy.contains('button', 'Увійти').click();

        cy.url().should('include', '/todo');
    });

    it('should navigate to register page when link is clicked', () => {
        cy.contains('Зареєструватися').click();
        cy.url().should('include', '/register');
    });
});