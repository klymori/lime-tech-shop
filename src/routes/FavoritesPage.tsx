import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleFavorite } from '../store/favoritesSlice'

export function FavoritesPage() {
	const dispatch = useAppDispatch()
	const items = useAppSelector((s) => s.favorites.items)

	return (
		<div className="page">
			<h1>Избранное</h1>
			{items.length === 0 ? (
				<p>Пока пусто</p>
			) : (
				<ul className="list">
					{items.map((p) => (
						<li key={p.id} className="list-item">
							<img src={p.image} alt={p.title} />
							<div className="info">
								<h3>{p.title}</h3>
								<p>{p.price.toLocaleString('ru-KG', { style: 'currency', currency: 'KGS' })}</p>
							</div>
							<button className="btn" onClick={() => dispatch(toggleFavorite(p))}>Убрать</button>
						</li>
					))}
				</ul>
			)}
		</div>
	)
}



