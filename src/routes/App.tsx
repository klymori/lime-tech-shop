import { Outlet } from 'react-router-dom'
import { Header } from '../ui/Header'
import { Footer } from '../ui/Footer'
import '../styles/theme.css'
import '../styles/layout.css'

export function App() {
	return (
		<div className="app">
			<Header />
			<main className="container">
				<Outlet />
			</main>
			<Footer />
		</div>
	)
}



