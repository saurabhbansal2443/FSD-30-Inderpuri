import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  cart: {},
  wishlist: {},
};

// {id : {data : {} , qunatity : 2 }, id : {data : {} , qunatity : 2 }}

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      let productData = action.payload;
      state.cart[productData.id] = {
        data: productData,
        quantity: 1,
      };
    },
    removeFromCart: (state, action) => {
      let id = action.payload;
      delete state.cart[id];
    },
    increaseQuantity: (state, action) => {
      let id = action.payload;
      state.cart[id].quantity++;
    },
    decreseQuantity: (state, action) => {
      let id = action.payload;
      if (state.cart[id].quantity > 1) {
        state.cart[id].quantity--;
      } else {
        delete state.cart[id];
      }
    },
    addToWishlist: (state, action) => {
      let productData = action.payload;
      state.wishlist[productData.id] = productData;
    },
    removeFromWishlist: (state, action) => {
      let id = action.payload;
      delete state.wishlist[id];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  decreseQuantity,
  increaseQuantity,
  addToWishlist,
  removeFromWishlist,
} = productSlice.actions;

export default productSlice.reducer;
