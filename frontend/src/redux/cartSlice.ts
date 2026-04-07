import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { foodI } from "../food";

export interface CartItem extends foodI {
  qty: number;
}

 interface cartState {
  cart: CartItem[];
}

const initialState: cartState = {
  cart: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    AddItem: (state, action: PayloadAction<CartItem>) => {
      const existItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existItem) {
        state.cart = state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        state.cart.push({ ...action.payload, qty: 1 });
      }
    },

    RemoveItem: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },

    IncrementQty: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.map((item) =>
        item.id === action.payload
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    },

    DecrementQty: (state, action: PayloadAction<number>) => {
      const item = state.cart.find((item) => item.id === action.payload);

      if (item && item.qty > 1) {
        state.cart = state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, qty: item.qty - 1 }
            : item
        );
      } else {
        state.cart = state.cart.filter((item) => item.id !== action.payload);
      }
    },
  },
});

export const { AddItem, RemoveItem, IncrementQty, DecrementQty } =
  cartSlice.actions;

export default cartSlice.reducer;