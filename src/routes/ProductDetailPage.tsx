import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { addToCart } from '../store/cartSlice'
import { toggleFavorite } from '../store/favoritesSlice'

export function ProductDetailPage() {
	const { id } = useParams()
	const navigate = useNavigate()
	const dispatch = useAppDispatch()
	const product = useAppSelector((s) => s.products.items.find((p) => p.id === id))
	if (!product) return <div className="page">Товар не найден</div>

	return (
		<div className="page">
			<div style={{ marginBottom: 8 }}>
				<Link className="nav-link" to="/">Главная</Link> / <Link className="nav-link" to={`/catalog/${product.category}`}>Каталог</Link> / <span className="muted">{product.title}</span>
			</div>
			<div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 480px) 1fr', gap: 20 }}>
				<img style={{ width: '100%', borderRadius: 16 }} src={product.image} alt={product.title} />
				<div>
					<h1 style={{ marginTop: 0 }}>{product.title}</h1>
					<div style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent)' }}>{product.price.toLocaleString('ru-KG', { style: 'currency', currency: 'KGS' })}</div>
					<p className="muted">{product.description}</p>
					<h3>Характеристики</h3>
					<ul>
						{Object.entries(product.specs).map(([k, v]) => (
							<li key={k}><strong>{k}:</strong> {String(v)}</li>
						))}
					</ul>
					<div style={{ display: 'flex', gap: 8 }}>
						<button className="btn" onClick={() => dispatch(addToCart(product))}>В корзину</button>
						<button className="btn outline" onClick={() => dispatch(toggleFavorite(product))}>В избранное</button>
						<button className="btn outline" onClick={() => navigate(-1)}>Назад</button>
					</div>
				</div>
			</div>
		</div>
	)
}



