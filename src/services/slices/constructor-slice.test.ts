import constructorReducer, {
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor
} from './constructor-slice';

// пример входного ингредиента (как в API) — без id (prepare добавит id)
const sampleIngredient = {
  _id: '643d69a5c3f7b9001cfa093c',
  name: 'Краторная булка N-200i',
  type: 'bun',
  proteins: 80,
  fat: 24,
  carbohydrates: 53,
  calories: 420,
  price: 1255,
  image: 'https://code.s3.yandex.net/react/code/bun-02.png',
  image_mobile: '',
  image_large: ''
};

const sampleFilling = {
  _id: '643d69a5c3f7b9001cfa0942',
  name: 'Соус Spicy-X',
  type: 'sauce',
  proteins: 30,
  fat: 20,
  carbohydrates: 40,
  calories: 30,
  price: 90,
  image: '',
  image_mobile: '',
  image_large: ''
};

describe('constructorSlice reducer', () => {
  it('добавляет булку (addIngredient) — bun заменяется', () => {
    const initial = undefined; // reducer должен инициализировать
    // вызов action creator с payload ingredient (prepare добавит uid)
    const stateAfter = constructorReducer(
      initial,
      addIngredient(sampleIngredient as any)
    );

    expect(stateAfter.bun).not.toBeNull();
    expect(stateAfter.bun?._id).toBe(sampleIngredient._id);
  });

  it('добавляет начинку в ingredients (addIngredient)', () => {
    const startState = {
      bun: null,
      ingredients: []
    };
    const next = constructorReducer(
      startState as any,
      addIngredient(sampleFilling as any)
    );
    expect(next.ingredients.length).toBe(1);
    expect(next.ingredients[0]._id).toBe(sampleFilling._id);
    expect(next.ingredients[0].id).toBeDefined(); // nanoid добавлен
  });

  it('удаляет ингредиент по id (removeIngredient)', () => {
    // сначала добавим два ингредиента с понятными id
    const added1 = constructorReducer(
      undefined,
      addIngredient(sampleFilling as any)
    );
    const added2 = constructorReducer(
      added1,
      addIngredient(sampleFilling as any)
    );
    // возьмём id первого
    const firstId = added2.ingredients[0].id;
    const afterRemove = constructorReducer(
      added2,
      removeIngredient({ id: firstId })
    );
    expect(
      afterRemove.ingredients.find((i) => i.id === firstId)
    ).toBeUndefined();
    expect(afterRemove.ingredients.length).toBe(1);
  });

  it('перемещает ингредиенты (moveIngredient)', () => {
    // состояние с 3 начинками (каждая addIngredient даёт уник. id)
    let state = constructorReducer(
      undefined,
      addIngredient(sampleFilling as any)
    );
    state = constructorReducer(state, addIngredient(sampleFilling as any));
    state = constructorReducer(state, addIngredient(sampleFilling as any));
    expect(state.ingredients.length).toBe(3);
    const id0 = state.ingredients[0].id;
    const id1 = state.ingredients[1].id;

    const moved = constructorReducer(
      state,
      moveIngredient({ fromIndex: 0, toIndex: 2 })
    );
    // элемент, который был в 0, теперь должен быть в конце
    expect(moved.ingredients[2].id).toBe(id0);
    // порядки поменялись
    expect(moved.ingredients.some((i) => i.id === id1)).toBeTruthy();
  });

  it('очищает конструктор (clearConstructor)', () => {
    let state = constructorReducer(
      undefined,
      addIngredient(sampleFilling as any)
    );
    state = constructorReducer(state, addIngredient(sampleIngredient as any));
    const cleared = constructorReducer(state, clearConstructor());
    expect(cleared.bun).toBeNull();
    expect(cleared.ingredients.length).toBe(0);
  });
});
