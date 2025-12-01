/// <reference types="cypress" />

describe('Оформление заказа', () => {
  beforeEach(() => {
    // mock ingredients
    cy.intercept('GET', '**/ingredients', { fixture: 'ingredients.json' }).as(
      'getIngredients'
    );

    // mock login
    cy.intercept('POST', '**/auth/login', { fixture: 'login.json' }).as(
      'login'
    );

    // mock user
    cy.intercept('GET', '**/auth/user', { fixture: 'user.json' }).as('getUser');

    // mock order
    cy.intercept('POST', '**/orders', { fixture: 'order.json' }).as(
      'makeOrder'
    );

    // <<< IMPORTANT: simulate saved refresh token so app will call fetchUserThunk
    cy.window().then((win) =>
      win.localStorage.setItem('refreshToken', 'test-refresh-token')
    );

    // now visit — app will detect refreshToken and call GET /auth/user
    cy.visit('/');
    cy.wait('@getIngredients');
    // wait for user fetch to complete so "user" is present in store
    cy.wait('@getUser');
  });

  it('оформляет заказ', () => {
    // ---------- 1. Открываем модалку ингредиента ----------
    cy.get('[data-testid="ingredient-card"]').first().click();
    cy.get('[data-testid="ingredient-modal"]').should('exist');
    cy.get('[data-testid="ingredient-details"]').should('exist');

    // Закрываем через крестик
    cy.get('[data-testid="ingredient-modal-close"]').click();
    cy.get('[data-testid="ingredient-modal"]').should('not.exist');

    // Открываем модалку снова
    cy.get('[data-testid="ingredient-card"]').first().click();
    cy.get('[data-testid="ingredient-modal"]').should('exist');

    // Закрываем по оверлею
    cy.get('[data-testid="modal-overlay"]').click({ force: true });
    cy.get('[data-testid="ingredient-modal"]').should('not.exist');


    // ---------- 2. Добавляем булку ----------
    cy.contains('Краторная булка N-200i')
      .closest('[data-testid="ingredient-card"]')
      .find('[data-testid="ingredient-add-button"]')
      .click();

    cy.get('[data-testid="constructor"]').contains('верх').should('exist');

    // ---------- 3. Добавляем начинку ----------
    cy.contains('Соус Spicy-X')
      .closest('[data-testid="ingredient-card"]')
      .find('[data-testid="ingredient-add-button"]')
      .click();

    cy.get('[data-testid="constructor"]')
      .contains('Выберите начинку')
      .should('not.exist');

     cy.contains('Биокотлета из марсианской Магнолии')
      .closest('[data-testid="ingredient-card"]')
      .find('[data-testid="ingredient-add-button"]')
      .click();

    cy.get('[data-testid="constructor"]')
      .contains('Соус Spicy-X')
      .should('exist');
    cy.get('[data-testid="constructor"]')
      .contains('Биокотлета из марсианской Магнолии')
      .should('exist');

    // ---------- 4. Кликаем "Оформить заказ" ----------
    cy.get('[data-testid="order-button"]').click();

    cy.wait('@makeOrder');

    // ---------- 5. Проверяем модалку заказа ----------
    cy.get('[data-testid="order-modal"]').should('exist');
    cy.contains('12345'); // номер заказа из фикстуры order.json

    // Закрываем модалку
    cy.get('[data-testid="order-modal-close"]').click();
    cy.get('[data-testid="order-modal"]').should('not.exist');
  });
});
