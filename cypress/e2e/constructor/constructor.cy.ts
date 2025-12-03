/// <reference types="cypress" />

import ingredients from '../../fixtures/ingredients.json';

type Ingredient = (typeof ingredients.data)[number];

describe('Оформление заказа', () => {
  let firstIngredient: Ingredient;

  beforeEach(() => {
    // mock ingredients
    cy.fixture('ingredients.json').then((data) => {
      firstIngredient = data.data[0]; // <-- сохраняем первый ингредиент
    });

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

    // имитация refreshToken
    cy.window().then((win) =>
      win.localStorage.setItem('refreshToken', 'test-refresh-token')
    );

    cy.visit('/');
    cy.wait('@getIngredients');
    cy.wait('@getUser');
  });

  it('Полный сценарий: модалка ингредиента → добавление → оформление заказа', () => {
    // ---------------------------------------------------------
    // 1. Открываем модалку ингредиента
    // ---------------------------------------------------------
    cy.get('[data-testid="ingredient-card"]').first().click();

    cy.get('[data-testid="ingredient-modal"]').should('exist');
    cy.get('[data-testid="ingredient-details"]').should('exist');

    // Проверяем правильные детали
    cy.get('[data-testid="ingredient-name"]').should(
      'contain',
      firstIngredient.name
    );

    cy.get('[data-testid="ingredient-calories"]').should(
      'contain',
      firstIngredient.calories
    );

    // Закрываем через крестик
    cy.get('[data-testid="ingredient-modal-close"]').click();
    cy.get('[data-testid="ingredient-modal"]').should('not.exist');

    // Открываем снова и закрываем по оверлею
    cy.get('[data-testid="ingredient-card"]').first().click();
    cy.get('[data-testid="ingredient-modal"]').should('exist');

    cy.get('[data-testid="modal-overlay"]').click({ force: true });
    cy.get('[data-testid="ingredient-modal"]').should('not.exist');

    // ---------------------------------------------------------
    // 2. Добавляем булку — проверяем, что именно она появилась
    // ---------------------------------------------------------
    cy.contains('Краторная булка N-200i')
      .closest('[data-testid="ingredient-card"]')
      .find('[data-testid="ingredient-add-button"]')
      .click();

    cy.get('[data-testid="constructor"]').should(
      'contain',
      'Краторная булка N-200i'
    );

    // ---------------------------------------------------------
    // 3. Добавляем начинки
    // ---------------------------------------------------------
    cy.contains('Соус Spicy-X')
      .closest('[data-testid="ingredient-card"]')
      .find('[data-testid="ingredient-add-button"]')
      .click();

    cy.contains('Биокотлета из марсианской Магнолии')
      .closest('[data-testid="ingredient-card"]')
      .find('[data-testid="ingredient-add-button"]')
      .click();

    // Проверяем, что обе начинки есть в конструкторе
    cy.get('[data-testid="constructor"]').should('contain', 'Соус Spicy-X');

    cy.get('[data-testid="constructor"]').should(
      'contain',
      'Биокотлета из марсианской Магнолии'
    );

    // ---------------------------------------------------------
    // 4. Оформляем заказ
    // ---------------------------------------------------------
    cy.get('[data-testid="order-button"]').click();

    cy.wait('@makeOrder');

    // ---------------------------------------------------------
    // 5. Проверяем модалку заказа
    // ---------------------------------------------------------
    cy.get('[data-testid="order-modal"]').should('exist');
    cy.contains('12345'); // номер заказа из фикстуры

    cy.get('[data-testid="order-modal-close"]').click();
    cy.get('[data-testid="order-modal"]').should('not.exist');
  });
});
