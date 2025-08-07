import { createSlice, current } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    user: "Demo",
    updatedAt: new Date().toLocaleString(),
    cartItems: [],
    total: 0,
    order: [],
    totalOrder: 0,
  },

  reducers: {
    addItems: (state, action) => {
      const { product, quantity } = action.payload;
      const productInCart = state.cartItems.find(
        (item) => item.id === product.id
      );
      if (!productInCart) {
        state.cartItems.push({ ...product, quantity });
      } else {
        productInCart.quantity += quantity;
      }
      state.updatedAt = new Date().toLocaleString();
      state.total = state.cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
    },
    removeItems: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );
      state.total = state.cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
      state.updatedAt = new Date().toLocaleString();
    },
    clearCart: (state, action) => {
      state.cartItems = [];
      state.updatedAt = new Date().toLocaleString();
      state.total = 0;
    },
    addOrder: (state, action) => {
      const { product, total } = action.payload;
      state.order.push({ ...product, total });
      state.totalOrder = state.order.reduce((acc, item) => acc + item.price, 0);
    },
    clearOrder: (state, action) => {
      state.order = [];
      state.updatedAt = new Date().toLocaleString();
      state.totalOrder = 0;
    },
  },
});

export const { addItems, removeItems, clearCart, addOrder, clearOrder } =
  cartSlice.actions;

export default cartSlice.reducer;
