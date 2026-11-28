import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    total: null,
    currency: null,
    items: [],
  },
  reducers: {
    setCart: (state, action) => {
      const cart = action.payload || {};
      state.items = Array.isArray(cart.items) ? cart.items : [];
      state.total = cart.total ?? cart.totalPrice ?? 0;
      state.currency = cart.currency ?? "INR";
    },
    addToCart: (state, action) => {
      const incomingItem = action.payload;
      const incomingProductId =
        incomingItem.product?._id || incomingItem.product;
      const incomingVariantId =
        incomingItem.variant?._id || incomingItem.variant;
      const existingItem = state.items.find((item) => {
        const productId = item.product?._id || item.product;
        const variantId = item.variant?._id || item.variant;
        return (
          productId?.toString() === incomingProductId?.toString() &&
          variantId?.toString() === incomingVariantId?.toString()
        );
      });

      if (existingItem) {
        existingItem.quantity += incomingItem.quantity;
      } else {
        state.items.push(incomingItem);
      }
    },
    updateQuantity: (state, action) => {
      const { productId, variantId } = action.payload;

      state.items = state.items.map((item) => {
        const itemProductId = item.product?._id || item.product;
        const itemVariantId = item.variant?._id || item.variant;

        if (
          itemProductId?.toString() === productId?.toString() &&
          itemVariantId?.toString() === variantId?.toString()
        ) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        } else {
          return item;
        }
      });
    },
    removeFromCart: (state, action) => {
      const { productId, variantId } = action.payload;

      state.items = state.items.map((item) => {
        const itemProductId = item.product?._id || item.product;
        const itemVariantId = item.variant?._id || item.variant;

        if (
          itemProductId?.toString() === productId?.toString() &&
          itemVariantId?.toString() === variantId?.toString()
        ) {
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        } else {
          return item;
        }
      });
    },
    deleteFromCart: (state, action) => {
      const { productId, variantId } = action.payload;

      state.items = state.items.filter((item) => {
        const itemProductId = item.product?._id || item.product;
        const itemVariantId = item.variant?._id || item.variant;

        return !(
          itemProductId?.toString() === productId?.toString() &&
          itemVariantId?.toString() === variantId?.toString()
        );
      });
    },
  },
});

export const { setCart, addToCart, updateQuantity, removeFromCart, deleteFromCart } = cartSlice.actions;
export default cartSlice.reducer;