import { rootReducer } from './reducers';
import { configureStore } from '@reduxjs/toolkit';

describe('rootReducer', () => {
  it('инициализируется с корректной структурой стейта', () => {
    const store = configureStore({ reducer: rootReducer });
    const state = store.getState();

    expect(state).toHaveProperty('ingredients');
    expect(state).toHaveProperty('user');
    expect(state).toHaveProperty('orders');
    expect(state).toHaveProperty('constructorBurger');
  });
});
