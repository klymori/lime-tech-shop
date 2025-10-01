import { useAppDispatch, useAppSelector } from '../store/hooks'
import { useEffect } from 'react'
import { fetchProducts } from '../store/productsSlice'
import { ProductGrid } from '../ui/ProductGrid'
import { Link } from 'react-router-dom'

export function HomePage() {
	const dispatch = useAppDispatch()
	const { items, status } = useAppSelector((s) => s.products)

	useEffect(() => {
		if (status === 'idle') dispatch(fetchProducts())
	}, [status, dispatch])

    return (
        <div className="page">
            <h1>Каталог техники</h1>
            <div style={{ margin: '8px 0 16px', display: 'flex', gap: 8 }}>
                <Link className="btn outline" to="/catalog/cars">Автомобили</Link>
                <Link className="btn outline" to="/catalog/bikes">Мотоциклы</Link>
                <Link className="btn outline" to="/catalog/trucks">Грузовики</Link>
                <Link className="btn outline" to="/catalog/electronics">Электроника</Link>
            </div>
            <ProductGrid products={items} loading={status === 'loading'} />
        </div>
    )
}


