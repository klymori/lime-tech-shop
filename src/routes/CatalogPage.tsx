import { Link, Outlet } from 'react-router-dom'

export function CatalogPage() {
	return (
		<div className="page">
			<nav style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
				<Link className="btn outline" to="/catalog/cars">Автомобили</Link>
				<Link className="btn outline" to="/catalog/bikes">Мотоциклы</Link>
				<Link className="btn outline" to="/catalog/trucks">Грузовики</Link>
				<Link className="btn outline" to="/catalog/electronics">Электроника</Link>
			</nav>
			<Outlet />
		</div>
	)
}



