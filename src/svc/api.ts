import axios from 'axios'
import { ProductsResponse } from '../types'
import { MOCK_PRODUCTS } from './mock'

const instance = axios.create({ baseURL: '/' })

async function getProducts(): Promise<ProductsResponse> {
	// emulate real request latency
	await new Promise((r) => setTimeout(r, 400))
	// return MOCK instead of real HTTP for now
	return MOCK_PRODUCTS
}

export const api = { getProducts }



