import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: {}, // id -> { id, name, price, image, quantity }
    isOpen: false,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items[product.id];
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items[product.id] = { ...product, quantity: 1 };
      }
      state.isOpen = true;
    },
    removeFromCart: (state, action) => {
      delete state.items[action.payload];
    },
    incrementQuantity: (state, action) => {
      const item = state.items[action.payload];
      if (item) item.quantity += 1;
    },
    decrementQuantity: (state, action) => {
      const item = state.items[action.payload];
      if (!item) return;
      if (item.quantity <= 1) {
        delete state.items[action.payload];
      } else {
        item.quantity -= 1;
      }
    },
    clearCart: (state) => {
      state.items = {};
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
  openCart,
  closeCart,
} = cartSlice.actions;

export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state) => Object.values(state.cart.items);
export const selectCartIsOpen = (state) => state.cart.isOpen;
export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce((sum, i) => sum + i.quantity * i.price, 0);
