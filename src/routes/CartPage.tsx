import { useAppDispatch, useAppSelector } from '../store/hooks'
import { removeFromCart, clearCart, changeQty } from '../store/cartSlice'

export function CartPage() {
	const dispatch = useAppDispatch()
	const items = useAppSelector((s) => s.cart.items)

    const total = items.reduce((sum, p) => sum + p.price * p.qty, 0)

	return (
		<div className="page">
			<h1>Корзина</h1>
			{items.length === 0 ? (
				<p>Пока пусто</p>
			) : (
				<>
					<ul className="list">
						{items.map((p) => (
							<li key={p.id} className="list-item">
								<img src={p.image} alt={p.title} />
                            <div className="info">
									<h3>{p.title}</h3>
								<p>{p.price.toLocaleString('ru-KG', { style: 'currency', currency: 'KGS' })}</p>
								</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <button className="btn" onClick={() => dispatch(changeQty({ id: p.id, qty: p.qty - 1 }))}>-</button>
                                <div className="badge">{p.qty}</div>
                                <button className="btn" onClick={() => dispatch(changeQty({ id: p.id, qty: p.qty + 1 }))}>+</button>
                            </div>
								<button className="btn" onClick={() => dispatch(removeFromCart(p.id))}>Убрать</button>
							</li>
						))}
					</ul>
					<div className="cart-summary">
						<div>Итого: {total.toLocaleString('ru-KG', { style: 'currency', currency: 'KGS' })}</div>
						<button className="btn" onClick={() => dispatch(clearCart())}>Очистить</button>
					</div>
				</>
			)}
		</div>
	)
}


