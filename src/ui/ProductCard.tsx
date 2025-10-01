import { useAppDispatch, useAppSelector } from '../store/hooks'
import { addToCart, removeFromCart } from '../store/cartSlice'
import { toggleFavorite } from '../store/favoritesSlice'
import { Product } from '../types'
import { Link } from 'react-router-dom'
import { useI18n } from '../store/i18n'

type Props = { product: Product }

export function ProductCard({ product }: Props) {
	const dispatch = useAppDispatch()
	const inCart = useAppSelector((s) => s.cart.items.some((p) => p.id === product.id))
	const isFav = useAppSelector((s) => s.favorites.items.some((p) => p.id === product.id))
	const { t } = useI18n()

	return (
		<div className="card">
		<Link to={`/catalog/${product.category}/${product.id}`}>
			<img className="card-image" src={product.image} alt={product.title} />
		</Link>
			<div className="card-body">
				<h3 className="card-title"><Link className="nav-link" to={`/catalog/${product.category}/${product.id}`}>{product.title}</Link></h3>
				<div className="card-price">{product.price.toLocaleString('ru-KG', { style: 'currency', currency: 'KGS' })}</div>
				<div className="card-actions">
					<button
						className={isFav ? 'btn outline active' : 'btn outline'}
						onClick={() => dispatch(toggleFavorite(product))}
					>
						{isFav ? t('inFavorites') : t('toFavorites')}
					</button>
					{inCart ? (
						<button className="btn danger" onClick={() => dispatch(removeFromCart(product.id))}>{t('removeFromCart')}</button>
					) : (
						<button className="btn" onClick={() => dispatch(addToCart(product))}>{t('addToCart')}</button>
					)}
				</div>
			</div>
		</div>
	)
}


