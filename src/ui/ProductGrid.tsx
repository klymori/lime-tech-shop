import { Product } from '../types'
import { ProductCard } from './ProductCard'

type Props = { products: Product[]; loading?: boolean }

export function ProductGrid({ products, loading }: Props) {
	if (loading) return <div className="skeleton-grid">Загрузка…</div>
	return (
		<div className="grid">
			{products.map((p) => (
				<ProductCard key={p.id} product={p} />
			))}
		</div>
	)
}



