import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { Product } from '../types'
import { api } from '../svc/api'

type State = { items: Product[]; status: 'idle' | 'loading' | 'succeeded' | 'failed' }
const initialState: State = { items: [], status: 'idle' }

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
	const res = await api.getProducts()
	return res
})

const slice = createSlice({
	name: 'products',
	initialState,
	reducers: {},
	extraReducers: (b) => {
		b.addCase(fetchProducts.pending, (s) => {
			s.status = 'loading'
		})
		b.addCase(fetchProducts.fulfilled, (s, a) => {
			s.status = 'succeeded'
			s.items = a.payload
		})
		b.addCase(fetchProducts.rejected, (s) => {
			s.status = 'failed'
		})
	},
})

export default slice.reducer



