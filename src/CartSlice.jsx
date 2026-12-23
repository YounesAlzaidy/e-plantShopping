import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload: plant }) {
      if (!state.items.some(({ name }) => name === plant.name)) {
        state.items.push({ ...plant, quantity: 1 })
      }
    },
    removeItem(state, { payload: name }) {
      state.items = state.items.filter((item) => item.name !== name)
    },
    updateQuantity(state, { payload: { name, quantity } }) {
      const item = state.items.find((item) => item.name === name)
      if (item && Number.isSafeInteger(quantity) && quantity > 0) {
        item.quantity = quantity
      }
    },
  },
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions
export const selectCartItems = (state) => state.cart.items
export const selectCartCount = (state) => selectCartItems(state)
  .reduce((total, item) => total + item.quantity, 0)
export default cartSlice.reducer
