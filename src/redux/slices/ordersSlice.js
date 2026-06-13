// ordersSlice.js

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const orderToUpdate = state.orders.find(order => order.id === orderId);

      if (orderToUpdate) {
        orderToUpdate.status = status;
      }
    },
    addOrder: (state, action) => {
        state.orders.push(action.payload);
    },
  },
});

export const { updateOrderStatus,addOrder } = ordersSlice.actions;
export const selectOrders = state => state.orders.orders;

export default ordersSlice.reducer;
