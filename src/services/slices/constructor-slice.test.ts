import constructorReducer, {
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor,
  initialStateConstructor
} from './constructor-slice';

import { TIngredient } from '@utils-types';

describe('constructor-slice tests', () => {
  // Пример обычного ингредиента
  const sampleIngredient: TIngredient = {
    _id: '111',
    name: 'Test Ingredient',
    type: 'main',
    proteins: 10,
    fat: 5,
    carbohydrates: 20,
    calories: 200,
    price: 100,
    image: 'img',
    image_mobile: 'img_mobile',
    image_large: 'img_large'
  };

  // Пример булки
  const sampleBun: TIngredient = {
    ...sampleIngredient,
    _id: 'bun1',
    type: 'bun'
  };

  it('should return initial state', () => {
    expect(constructorReducer(undefined, { type: '' })).toEqual(
      initialStateConstructor
    );
  });

  it('should add bun and replace old one', () => {
    const state1 = constructorReducer(
      initialStateConstructor,
      addIngredient(sampleBun)
    );

    expect(state1.bun).not.toBeNull();
    expect(state1.bun?.type).toBe('bun');

    const newBun = { ...sampleBun, _id: 'bun2' };

    const state2 = constructorReducer(state1, addIngredient(newBun));

    expect(state2.bun?._id).toBe('bun2');
  });

  it('should add a filling ingredient', () => {
    const state = constructorReducer(
      initialStateConstructor,
      addIngredient(sampleIngredient)
    );

    expect(state.ingredients.length).toBe(1);
    expect(state.ingredients[0].type).toBe('main');
  });

  it('should remove ingredient by id', () => {
    const state1 = constructorReducer(
      initialStateConstructor,
      addIngredient(sampleIngredient)
    );

    const addedId = state1.ingredients[0].id;

    const state2 = constructorReducer(
      state1,
      removeIngredient({ id: addedId })
    );

    expect(state2.ingredients.length).toBe(0);
  });

  it('should move ingredient inside array', () => {
    const ing1 = addIngredient(sampleIngredient);
    const ing2 = addIngredient(sampleIngredient);

    let state = constructorReducer(initialStateConstructor, ing1);
    state = constructorReducer(state, ing2);

    const id1 = state.ingredients[0].id;
    const id2 = state.ingredients[1].id;

    const moved = constructorReducer(
      state,
      moveIngredient({ fromIndex: 0, toIndex: 1 })
    );

    expect(moved.ingredients[0].id).toBe(id2);
    expect(moved.ingredients[1].id).toBe(id1);
  });

  it('should clear constructor', () => {
    let state = constructorReducer(
      initialStateConstructor,
      addIngredient(sampleBun)
    );
    state = constructorReducer(state, addIngredient(sampleIngredient));

    const cleared = constructorReducer(state, clearConstructor());

    expect(cleared).toEqual(initialStateConstructor);
  });
});
