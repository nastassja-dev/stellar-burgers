import ingredientsReducer, {
  selectIngredientsLoading
} from './ingredients-slice';
import { fetchIngredients } from '@thunks';

describe('ingredientsSlice reducer', () => {
  it('при pending устанавливает isLoading = true', () => {
    const initial = undefined;
    const state = ingredientsReducer(initial as any, {
      type: fetchIngredients.pending.type
    });
    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('при fulfilled записывает данные и isLoading = false', () => {
    const payload = [
      {
        _id: '1',
        name: 'a',
        type: 'main',
        proteins: 1,
        fat: 1,
        carbohydrates: 1,
        calories: 1,
        price: 1,
        image: '',
        image_small: '',
        image_large: ''
      }
    ];
    const state = ingredientsReducer(undefined as any, {
      type: fetchIngredients.fulfilled.type,
      payload
    });
    expect(state.isLoading).toBe(false);
    expect(state.ingredients).toEqual(payload);
  });

  it('при rejected записывает ошибку и isLoading = false', () => {
    const err = 'fail';
    const state = ingredientsReducer(undefined as any, {
      type: fetchIngredients.rejected.type,
      payload: err
    });
    expect(state.isLoading).toBe(false);
    expect(state.error).toBe(err);
  });
});
