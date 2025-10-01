import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { store } from './store/store'
import { App } from './routes/App'
import { I18nProvider } from './store/i18n'
import { AuthPage } from './routes/AuthPage'
import { HomePage } from './routes/HomePage'
import { CatalogPage } from './routes/CatalogPage'
import { CategoryPage } from './routes/CategoryPage'
import { ProductDetailPage } from './routes/ProductDetailPage'
import { CartPage } from './routes/CartPage'
import { FavoritesPage } from './routes/FavoritesPage'
import { AboutPage } from './routes/AboutPage'
import { ContactsPage } from './routes/ContactsPage'
import { NotFoundPage } from './routes/NotFoundPage'
import './styles/index.css'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: 'catalog', element: <CatalogPage />, children: [
				{ path: ':category', element: <CategoryPage /> },
				{ path: ':category/:id', element: <ProductDetailPage /> },
			]},
			{ path: 'cart', element: <CartPage /> },
			{ path: 'favorites', element: <FavoritesPage /> },
			{ path: 'about', element: <AboutPage /> },
			{ path: 'contacts', element: <ContactsPage /> },
      { path: 'auth', element: <AuthPage /> },
			{ path: '*', element: <NotFoundPage /> },
		],
	},
])

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
    <Provider store={store}>
      <I18nProvider>
        <RouterProvider router={router} />
      </I18nProvider>
    </Provider>
	</React.StrictMode>
)


