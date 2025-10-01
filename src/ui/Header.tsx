import { Link, NavLink } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import { useState } from 'react'
import { FaHeart, FaShoppingCart } from 'react-icons/fa'
import { useI18n } from '../store/i18n'

export function Header() {
	const cartCount = useAppSelector((s) => s.cart.items.length)
	const favCount = useAppSelector((s) => s.favorites.items.length)
	const [open, setOpen] = useState(false)
	const { t, toggle } = useI18n()

	return (
		<header className="header">
			<div className="container header-row">
				<Link to="/" className="logo">LimeTech</Link>
				<button className={open ? 'burger open' : 'burger'} aria-label="Меню" aria-expanded={open} onClick={() => setOpen(!open)}>
					<span></span><span></span><span></span>
				</button>
				<nav className={open ? 'nav nav-open' : 'nav'} onClick={() => setOpen(false)}>
					<NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{t('home')}</NavLink>
					<NavLink to="/catalog" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{t('catalog')}</NavLink>
					<NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{t('about')}</NavLink>
					<NavLink to="/contacts" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{t('contacts')}</NavLink>
				</nav>
				<div className="header-actions" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
					<button className="icon-btn" onClick={toggle} title="Language">RU / EN</button>
					<NavLink to="/favorites" className={({ isActive }) => isActive ? 'icon-link active' : 'icon-link'}>
						<FaHeart size={22} />
						{favCount > 0 && <span className="badge">{favCount}</span>}
					</NavLink>
					<NavLink to="/cart" className={({ isActive }) => isActive ? 'icon-link active' : 'icon-link'}>
						<FaShoppingCart size={22} />
						{cartCount > 0 && <span className="badge">{cartCount}</span>}
					</NavLink>
				</div>
			</div>
			{open && <div className="backdrop" onClick={() => setOpen(false)} />}
		</header>
	)
}


