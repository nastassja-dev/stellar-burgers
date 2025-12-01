//src/services/slices/user-slice.test.ts
import userReducer, {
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

describe('userSlice reducer', () => {
  const initialState = {
    user: null,
    isAuthChecked: false,
    loading: false,
    error: null
  };

  it('должен вернуть initialState по умолчанию', () => {
    expect(userReducer(undefined, { type: '' })).toEqual(initialState);
  });

  // -------------------------
  // setUser
  // -------------------------
  it('setUser устанавливает user', () => {
    const user = { email: 'test@mail.com', name: 'Test' };

    const next = userReducer(initialState, setUser(user));

    expect(next.user).toEqual(user);
  });

  // -------------------------
  // setIsAuthChecked
  // -------------------------
  it('setIsAuthChecked выставляет isAuthChecked', () => {
    const next = userReducer(initialState, setIsAuthCheckedAction(true));

    expect(next.isAuthChecked).toBe(true);
  });

  // -------------------------
  // REGISTER
  // -------------------------
  it('registerUserThunk.pending → loading = true', () => {
    const next = userReducer(
      initialState,
      registerUserThunk.pending('reqId', {} as any)
    );
    expect(next.loading).toBe(true);
  });

  it('registerUserThunk.fulfilled → user сохраняется', () => {
    const payload = { user: { email: 'mail', name: 'A' } };

    const next = userReducer(
      initialState,
      registerUserThunk.fulfilled(payload as any, 'reqId', {} as any)
    );

    expect(next.user).toEqual(payload.user);
    expect(next.isAuthChecked).toBe(true);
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

    expect(next.user).toEqual(payload.user);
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

    expect(next.user).toEqual(payload.user);
    expect(next.isAuthChecked).toBe(true);
  });

  it('fetchUserThunk.rejected → user = null, authChecked = true', () => {
    const next = userReducer(
      initialState,
      fetchUserThunk.rejected(null as any, 'reqId', undefined)
    );

    expect(next.user).toBeNull();
    expect(next.isAuthChecked).toBe(true);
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

    expect(next.user).toEqual(payload.user);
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

    expect(next.user).toBeNull();
  });
});
