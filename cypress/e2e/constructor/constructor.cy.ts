/// <reference types="cypress" />

import ingredients from '../../fixtures/ingredients.json';
type Ingredient = (typeof ingredients.data)[number];

// ----------------------------------------
// Константы-селекторы
// ----------------------------------------
const SELECTORS = {
  ingredientCard: '[data-testid="ingredient-card"]',
  ingredientModal: '[data-testid="ingredient-modal"]',
  ingredientModalClose: '[data-testid="ingredient-modal-close"]',
  ingredientName: '[data-testid="ingredient-name"]',
  ingredientCalories: '[data-testid="ingredient-calories"]',
  ingredientAddButton: '[data-testid="ingredient-add-button"]',
  modalOverlay: '[data-testid="modal-overlay"]',
  constructor: '[data-testid="constructor"]',
  orderButton: '[data-testid="order-button"]',
  orderModal: '[data-testid="order-modal"]',
  orderModalClose: '[data-testid="order-modal-close"]'
};

describe('Бургер-конструктор — E2E', () => {
  let firstIngredient: Ingredient;

  beforeEach(() => {
    cy.fixture('ingredients.json').then((data) => {
      firstIngredient = data.data[0];
    });

    cy.intercept('GET', '**/ingredients', { fixture: 'ingredients.json' }).as(
      'getIngredients'
    );
    cy.intercept('POST', '**/auth/login', { fixture: 'login.json' }).as(
      'login'
    );
    cy.intercept('GET', '**/auth/user', { fixture: 'user.json' }).as('getUser');
    cy.intercept('POST', '**/orders', { fixture: 'order.json' }).as(
      'makeOrder'
    );

    cy.window().then((win) => {
      win.localStorage.setItem('refreshToken', 'test-refresh-token');
    });

    cy.visit('/');
    cy.wait('@getIngredients');
    cy.wait('@getUser');

    // alias для первого ингредиента
    cy.get(SELECTORS.ingredientCard).first().as('firstCard');
  });

  // ----------------------------------------
  // 1. МОДАЛКА ИНГРЕДИЕНТА
  // ----------------------------------------
  it('Открывает и закрывает модалку ингредиента с корректными данными', () => {
    cy.get('@firstCard').click();

    cy.get(SELECTORS.ingredientModal).should('exist');

    cy.get(SELECTORS.ingredientName).should('contain', firstIngredient.name);
    cy.get(SELECTORS.ingredientCalories).should(
      'contain',
      firstIngredient.calories
    );

    // Закрываем крестиком
    cy.get(SELECTORS.ingredientModalClose).click();
    cy.get(SELECTORS.ingredientModal).should('not.exist');

    // Открываем снова и закрываем по оверлею
    cy.get('@firstCard').click();
    cy.get(SELECTORS.ingredientModal).should('exist');

    cy.get(SELECTORS.modalOverlay).click({ force: true });
    cy.get(SELECTORS.ingredientModal).should('not.exist');
  });

  // ----------------------------------------
  // 2. ДОБАВЛЕНИЕ ИНГРЕДИЕНТОВ
  // ----------------------------------------
  it('Добавляет булку и начинки в конструктор', () => {
    // Добавляем булку
    cy.contains('Краторная булка N-200i')
      .closest(SELECTORS.ingredientCard)
      .find(SELECTORS.ingredientAddButton)
      .click();

    cy.get(SELECTORS.constructor).should('contain', 'Краторная булка N-200i');

    // Добавляем начинки
    cy.contains('Соус Spicy-X')
      .closest(SELECTORS.ingredientCard)
      .find(SELECTORS.ingredientAddButton)
      .click();

    cy.contains('Биокотлета из марсианской Магнолии')
      .closest(SELECTORS.ingredientCard)
      .find(SELECTORS.ingredientAddButton)
      .click();

    cy.get(SELECTORS.constructor).should('contain', 'Соус Spicy-X');
    cy.get(SELECTORS.constructor).should(
      'contain',
      'Биокотлета из марсианской Магнолии'
    );
  });

  // ----------------------------------------
  // 3. ОФОРМЛЕНИЕ ЗАКАЗА
  // ----------------------------------------
  it('Оформляет заказ и показывает корректный номер', () => {
    // Добавляем хотя бы один ингредиент
    cy.contains('Краторная булка N-200i')
      .closest(SELECTORS.ingredientCard)
      .find(SELECTORS.ingredientAddButton)
      .click();

    // Жмём кнопку заказа
    cy.get(SELECTORS.orderButton).click();

    cy.wait('@makeOrder');

    cy.get(SELECTORS.orderModal).should('exist');
    cy.contains('12345'); // номер заказа

    cy.get(SELECTORS.orderModalClose).click();
    cy.get(SELECTORS.orderModal).should('not.exist');
  });
});
