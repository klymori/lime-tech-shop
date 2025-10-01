import { Link, useParams } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import { ProductGrid } from '../ui/ProductGrid'

export function CategoryPage() {
	const { category } = useParams()
	const products = useAppSelector((s) => s.products.items)
	const filtered = products.filter((p) => p.category === category)

	return (
		<div className="page">
			<div style={{ marginBottom: 8 }}>
				<Link className="nav-link" to="/">Главная</Link> / <Link className="nav-link" to="/catalog">Каталог</Link> / <span className="muted">{category}</span>
			</div>
			<h2 style={{ marginTop: 0 }}>Категория: {category}</h2>
			<ProductGrid products={filtered} />
		</div>
	)
}



