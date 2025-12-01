import ordersReducer, { clearOrder } from './order-slice';
import {
  fetchFeedThunk,
  fetchOrderByNumberThunk,
  fetchUserOrdersThunk,
  createOrderThunk
} from '../thunks/order-thunks';

describe('ordersSlice reducer', () => {
  const initialState = {
    feed: [],
    userOrders: [],
    currentOrder: undefined,
    isLoading: false,
    error: null,
    total: 0,
    totalToday: 0
  };

  it('должен вернуть initialState по умолчанию', () => {
    expect(ordersReducer(undefined, { type: '' })).toEqual(initialState);
  });

  // -----------------------------
  // FEED
  // -----------------------------
  it('fetchFeedThunk.pending → выставляет isLoading = true', () => {
    const next = ordersReducer(
      initialState,
      fetchFeedThunk.pending('', undefined)
    );
    expect(next.isLoading).toBe(true);
    expect(next.error).toBeNull();
  });

  it('fetchFeedThunk.fulfilled → записывает данные фида', () => {
    const payload = {
      orders: [
        {
          _id: '1',
          name: 'Order',
          status: 'done',
          createdAt: '',
          updatedAt: '',
          number: 1,
          ingredients: []
        }
      ],
      total: 100,
      totalToday: 5
    };

    const next = ordersReducer(
      initialState,
      fetchFeedThunk.fulfilled(payload, '', undefined)
    );

    expect(next.isLoading).toBe(false);
    expect(next.feed).toEqual(payload.orders);
    expect(next.total).toBe(100);
    expect(next.totalToday).toBe(5);
  });

  it('fetchFeedThunk.rejected → error записывается', () => {
    const next = ordersReducer(
      initialState,
      fetchFeedThunk.rejected(new Error(), '', undefined, 'Ошибка')
    );
    expect(next.isLoading).toBe(false);
    expect(next.error).toBe('Ошибка');
  });

  // -----------------------------
  // ORDER BY NUMBER
  // -----------------------------
  it('fetchOrderByNumberThunk.pending → очищает currentOrder', () => {
    const state = { ...initialState, currentOrder: { number: 55 } as any };

    const next = ordersReducer(state, fetchOrderByNumberThunk.pending('', 0));

    expect(next.isLoading).toBe(true);
    expect(next.currentOrder).toBeUndefined();
  });

  it('fetchOrderByNumberThunk.fulfilled → записывает currentOrder', () => {
    const payload = { number: 777 } as any;

    const next = ordersReducer(
      initialState,
      fetchOrderByNumberThunk.fulfilled(payload, '', 0)
    );

    expect(next.currentOrder).toEqual(payload);
    expect(next.isLoading).toBe(false);
  });

  // -----------------------------
  // USER ORDERS
  // -----------------------------
  it('fetchUserOrdersThunk.fulfilled → сохраняет заказы пользователя', () => {
    const payload = [{ number: 1 }] as any;

    const next = ordersReducer(
      initialState,
      fetchUserOrdersThunk.fulfilled(payload, '', undefined)
    );

    expect(next.userOrders).toEqual(payload);
    expect(next.isLoading).toBe(false);
  });

  // -----------------------------
  // CREATE ORDER
  // -----------------------------
  it('createOrderThunk.fulfilled → записывает сформированный заказ', () => {
    const payload = { number: 999 } as any;

    const next = ordersReducer(
      initialState,
      createOrderThunk.fulfilled(payload, '', [] as string[])
    );

    expect(next.currentOrder).toEqual(payload);
    expect(next.isLoading).toBe(false);
  });

  // -----------------------------
  // clearOrder
  // -----------------------------
  it('clearOrder → очищает текущий заказ', () => {
    const state = { ...initialState, currentOrder: { number: 1 } as any };

    const next = ordersReducer(state, clearOrder());

    expect(next.currentOrder).toBeUndefined();
  });
});
