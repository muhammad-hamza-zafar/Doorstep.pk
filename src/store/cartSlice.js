import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const incoming = action.payload;
      const existing = state.items.find((item) => item.id === incoming.id);

      if (existing) {
        existing.quantity += incoming.quantity ?? 1;
        return;
      }

      state.items.push({ ...incoming, quantity: incoming.quantity ?? 1 });
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, type } = action.payload;
      const target = state.items.find((item) => item.id === id);

      if (!target) {
        return;
      }

      if (type === "increment") {
        target.quantity += 1;
        return;
      }

      if (type === "decrement") {
        target.quantity = Math.max(1, target.quantity - 1);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
