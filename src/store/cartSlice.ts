import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { CartItem, Product } from '../types'

type State = { items: CartItem[] }
const initialState: State = { items: JSON.parse(localStorage.getItem('cart') || '[]') }

const slice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
        const existing = state.items.find((p) => p.id === action.payload.id)
        if (existing) existing.qty += 1
        else state.items.push({ ...action.payload, qty: 1 })
        localStorage.setItem('cart', JSON.stringify(state.items))
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
        state.items = state.items.filter((p) => p.id !== action.payload)
        localStorage.setItem('cart', JSON.stringify(state.items))
    },
    changeQty: (state, action: PayloadAction<{ id: string; qty: number }>) => {
        const item = state.items.find((p) => p.id === action.payload.id)
        if (item) item.qty = Math.max(1, action.payload.qty)
        localStorage.setItem('cart', JSON.stringify(state.items))
    },
    clearCart: (state) => {
			state.items = []
			localStorage.setItem('cart', JSON.stringify(state.items))
		},
	},
})

export const { addToCart, removeFromCart, changeQty, clearCart } = slice.actions
export default slice.reducer


