import { Product } from '../types'

const BASE: Product[] = [
	{ id: 't1', title: 'LimeCar X1 Электрокар', price: 1550000, image: 'https://images.unsplash.com/photo-1511910849309-0dffb6f1d39f?q=80&w=1200&auto=format&fit=crop', category: 'cars', subcategory: 'electric', description: 'Современный электрокар для города с быстрым зарядом.', specs: { Мощность: '200 л.с.', Пробег: '420 км', 'Год выпуска': 2025, Цвет: 'Лаймовый' } },
	{ id: 't2', title: 'LimeTruck Pro Грузовик', price: 2450000, image: 'https://images.unsplash.com/photo-1627452220538-52c58dc08ed6?q=80&w=1200&auto=format&fit=crop', category: 'trucks', subcategory: 'medium', description: 'Надежный грузовик для бизнеса и стройки.', specs: { Грузоподъемность: '5 т', Двигатель: 'Дизель', 'Год выпуска': 2026, Цвет: 'Белый' } },
	{ id: 't3', title: 'LimeBike S Электробайк', price: 120000, image: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=1200&auto=format&fit=crop', category: 'bikes', subcategory: 'electric', description: 'Легкий и быстрый электровелосипед.', specs: { Мощность: '500 Вт', Скорость: '35 км/ч', Запас: '60 км', Цвет: 'Черный/Лайм' } },
	{ id: 't4', title: 'LimeDrone 4K Дрон', price: 58000, image: 'https://images.unsplash.com/photo-1504198266285-165a3d5a8f80?q=80&w=1200&auto=format&fit=crop', category: 'electronics', subcategory: 'drones', description: 'Компактный дрон с камерой 4K и стабилизацией.', specs: { Камера: '4K', Время: '35 мин', Дальность: '5 км', Цвет: 'Серый' } },
	{ id: 't5', title: 'LimeLoader Погрузчик', price: 860000, image: 'https://images.unsplash.com/photo-1624396962662-48b870f31783?q=80&w=1200&auto=format&fit=crop', category: 'trucks', subcategory: 'loader', description: 'Мощный погрузчик для склада и стройки.', specs: { Мощность: '110 кВт', Вес: '7 т', Кабина: 'Кондиционер', Цвет: 'Желтый' } },
	{ id: 't6', title: 'LimeBoat R Катер', price: 970000, image: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1200&auto=format&fit=crop', category: 'electronics', subcategory: 'boats', description: 'Скоростной катер для отдыха и рыбалки.', specs: { Длина: '6 м', Двигатель: '150 л.с.', Материал: 'Стеклопластик', Цвет: 'Белый' } }
]

const EXTRAS: Product[] = Array.from({ length: 20 }, (_v, i) => {
	const index = i + 1
	return BASE.map((p, idx) => ({
		...p,
		id: `${p.id}-${index}`,
		title: `${p.title} ${index}`,
		price: p.price + (index * 1000 + idx * 500),
		image: p.image,
	}))
}).flat()

export const MOCK_PRODUCTS: Product[] = [...BASE, ...EXTRAS]


