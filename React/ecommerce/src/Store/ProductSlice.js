import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  cart: {},
};

// {id : {data : {} , qunatity : 2 }, id : {data : {} , qunatity : 2 }}

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addToCart: () => {},
    removeFromCart: () => {},
    decreseQuantity: () => {},
    increaseQuantity: () => {},
  },
});

export const { addToCart, removeFromCart, decreseQuantity, increaseQuantity } =
  productSlice.actions;

export default productSlice.reducer;
