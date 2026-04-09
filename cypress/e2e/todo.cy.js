describe('Todo Management', () => {
    const uniqueUsername = `todo_user_${Date.now()}`;
    const password = 'password123';

    before(() => {
        cy.visit('/register');
        cy.get('input[name="username"]').type(uniqueUsername);
        cy.get('input[name="email"]').type(`${uniqueUsername}@example.com`);
        cy.get('input[name="password"]').type(password);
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

    it('should add a new task', () => {
        const taskName = `New E2E Task ${Date.now()}`;

        cy.get('input[placeholder="Що плануєте зробити?"]').type(taskName);
        cy.contains('button', 'Додати').click();
        cy.contains(taskName).should('be.visible');
        cy.get('input[placeholder="Що плануєте зробити?"]').should('have.value', '');
    });

    it('should toggle a task status', () => {
        cy.get('.group').first().within(() => {
            cy.get('span').click();
            cy.get('span').should('have.class', 'line-through');
        });
    });
});