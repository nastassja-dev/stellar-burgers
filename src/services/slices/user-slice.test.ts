import userReducer, {
  initialStateUser as initialState,
  setUser,
  selectUser,
  selectUserLoading,
  selectIsAuthChecked
} from './user-slice';

import {
  loginUserThunk,
  logoutUserThunk,
  registerUserThunk,
  updateUserThunk,
  fetchUserThunk,
  setIsAuthChecked as setIsAuthCheckedAction
} from '../thunks/user-thunks';

// Ключи состояния
const FIELD_USER = 'user';
const FIELD_AUTH = 'isAuthChecked';
const FIELD_LOADING = 'loading';

describe('userSlice reducer', () => {
  it('возвращает initialState по умолчанию', () => {
    expect(userReducer(undefined, { type: '' })).toEqual(initialState);
  });

  // -------------------------
  // setUser
  // -------------------------
  it('setUser устанавливает user', () => {
    const user = { email: 'test@mail.com', name: 'Test' };
    const next = userReducer(initialState, setUser(user));

    expect(next[FIELD_USER]).toEqual(user);
  });

  // -------------------------
  // setIsAuthChecked
  // -------------------------
  it('setIsAuthChecked выставляет isAuthChecked', () => {
    const next = userReducer(initialState, setIsAuthCheckedAction(true));
    expect(next[FIELD_AUTH]).toBe(true);
  });

  // -------------------------
  // REGISTER
  // -------------------------
  it('registerUserThunk.pending → loading = true', () => {
    const next = userReducer(
      initialState,
      registerUserThunk.pending('reqId', {} as any)
    );
    expect(next[FIELD_LOADING]).toBe(true);
  });

  it('registerUserThunk.fulfilled → user сохраняется', () => {
    const payload = { user: { email: 'mail', name: 'A' } };

    const next = userReducer(
      initialState,
      registerUserThunk.fulfilled(payload as any, 'reqId', {} as any)
    );

    expect(next[FIELD_USER]).toEqual(payload.user);
    expect(next[FIELD_AUTH]).toBe(true);
  });

  it('registerUserThunk.rejected → error записан', () => {
    const next = userReducer(
      initialState,
      registerUserThunk.rejected('Ошибка' as any, 'reqId', {} as any, 'Ошибка')
    );

    expect(next.error).toBe('Ошибка');
    expect(next.loading).toBe(false);
  });

  // -------------------------
  // LOGIN
  // -------------------------
  it('loginUserThunk.fulfilled → user записан', () => {
    const payload = { user: { name: 'Bob', email: 'b@b.ru' } };

    const next = userReducer(
      initialState,
      loginUserThunk.fulfilled(payload as any, 'reqId', {} as any)
    );

    expect(next[FIELD_USER]).toEqual(payload.user);
  });

  it('loginUserThunk.rejected → error записан', () => {
    const next = userReducer(
      initialState,
      loginUserThunk.rejected('Ошибка' as any, 'reqId', {} as any, 'Ошибка')
    );

    expect(next.error).toBe('Ошибка');
    expect(next.loading).toBe(false);
  });

  // -------------------------
  // FETCH USER
  // -------------------------
  it('fetchUserThunk.fulfilled → user записан и authChecked = true', () => {
    const payload = { user: { name: 'Test', email: 'test' } };

    const next = userReducer(
      initialState,
      fetchUserThunk.fulfilled(payload as any, 'reqId', undefined)
    );

    expect(next[FIELD_USER]).toEqual(payload.user);
    expect(next[FIELD_AUTH]).toBe(true);
  });

  it('fetchUserThunk.rejected → user = null, authChecked = true', () => {
    const next = userReducer(
      initialState,
      fetchUserThunk.rejected(null as any, 'reqId', undefined)
    );

    expect(next[FIELD_USER]).toBeNull();
    expect(next[FIELD_AUTH]).toBe(true);
  });

  // -------------------------
  // UPDATE USER
  // -------------------------
  it('updateUserThunk.fulfilled → обновляет user', () => {
    const payload = { user: { name: 'NewName', email: 'new@mail' } };

    const next = userReducer(
      initialState,
      updateUserThunk.fulfilled(payload as any, 'reqId', {} as any)
    );

    expect(next[FIELD_USER]).toEqual(payload.user);
  });

  it('updateUserThunk.rejected → error записан', () => {
    const next = userReducer(
      initialState,
      updateUserThunk.rejected('Ошибка' as any, 'reqId', {} as any, 'Ошибка')
    );

    expect(next.error).toBe('Ошибка');
    expect(next.loading).toBe(false);
  });

  // -------------------------
  // LOGOUT
  // -------------------------
  it('logoutUserThunk.fulfilled → user = null', () => {
    const state = { ...initialState, user: { name: 'A', email: 'b' } };

    const next = userReducer(
      state,
      logoutUserThunk.fulfilled(undefined, 'reqId', undefined)
    );

    expect(next[FIELD_USER]).toBeNull();
  });

  it('logoutUserThunk.rejected → error записан', () => {
    const next = userReducer(
      initialState,
      logoutUserThunk.rejected('Ошибка' as any, 'reqId', undefined, 'Ошибка')
    );

    expect(next.error).toBe('Ошибка');
    expect(next.loading).toBe(false);
  });
});
