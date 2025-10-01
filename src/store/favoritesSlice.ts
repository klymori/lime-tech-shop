import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Product } from '../types'

type State = { items: Product[] }
const initialState: State = { items: JSON.parse(localStorage.getItem('favorites') || '[]') }

const slice = createSlice({
	name: 'favorites',
	initialState,
	reducers: {
		toggleFavorite: (state, action: PayloadAction<Product>) => {
			const exists = state.items.some((p) => p.id === action.payload.id)
			state.items = exists
				? state.items.filter((p) => p.id !== action.payload.id)
				: [...state.items, action.payload]
			localStorage.setItem('favorites', JSON.stringify(state.items))
		},
	},
})

export const { toggleFavorite } = slice.actions
export default slice.reducer



