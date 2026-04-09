describe('Profile Page', () => {
    const uniqueUsername = `prof_user_${Date.now()}`;
    const email = `${uniqueUsername}@example.com`;
    const password = 'password123';

    before(() => {
        cy.visit('/register');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="email"]').type(email);
        cy.get('input[name="password"]').type(password);
        cy.get('select[name="gender"]').select('M');
        cy.get('input[name="birth_date"]').type('2000-01-01');
        cy.contains('button', 'Зареєструватися').click();
        cy.url().should('not.include', '/register');
    });

    beforeEach(() => {
        cy.visit('/login');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="password"]').type(password);
        cy.contains('button', 'Увійти').click();
        cy.url().should('include', '/todo');
    });

    it('should display user profile page correctly', () => {
        cy.contains('Профіль').click();
        cy.url().should('include', '/profile');

        cy.contains('Профіль користувача').should('be.visible');
        cy.contains(uniqueUsername).should('be.visible');

    });
});