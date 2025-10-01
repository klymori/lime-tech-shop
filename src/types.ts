export type ProductSpec = Record<string, string | number>

export type Product = {
	id: string
	title: string
	price: number
	image: string
	category: string // e.g., cars, bikes, trucks, electronics
	subcategory: string // e.g., sport, suv, electric
	description: string
	specs: ProductSpec
}

export type ProductsResponse = Product[]

export type CartItem = {
	id: string
	title: string
	price: number
	image: string
	qty: number
}


