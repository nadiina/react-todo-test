describe('Navbar Component', () => {
    const uniqueUsername = `nav_user_${Date.now()}`;
    const password = 'password123';

    before(() => {
        cy.visit('/register');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="email"]').type(`${uniqueUsername}@example.com`);
        cy.get('input[name="password"]').type(password);
        cy.contains('button', 'Зареєструватися').click();
        cy.url().should('not.include', '/register');
    });

    it('should display guest links when not logged in', () => {
        cy.clearLocalStorage();
        cy.visit('/');

        cy.get('nav').within(() => {
            cy.contains('ToDo App').should('be.visible');
            cy.contains('Про додаток').should('be.visible');
            cy.contains('Вхід').should('be.visible');
            cy.contains('Реєстрація').should('be.visible');
            cy.contains('Завдання').should('not.exist');
            cy.contains('Профіль').should('not.exist');
        });
    });

    it('should display user links when logged in', () => {
        cy.visit('/login');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="password"]').type(password);
        cy.contains('button', 'Увійти').click();
        cy.url().should('include', '/todo');

        cy.get('nav').within(() => {
            cy.contains('Завдання').should('be.visible');
            cy.contains('Профіль').should('be.visible');
            cy.contains('Вихід').should('be.visible');
            cy.contains('Вхід').should('not.exist');
            cy.contains('Реєстрація').should('not.exist');
        });
    });


});