import { createContext, ReactNode, useContext, useMemo, useState } from 'react'

export type Locale = 'ru' | 'en'

type I18nContextValue = {
  locale: Locale
  toggle: () => void
  t: (key: string) => string
}

const STRINGS: Record<Locale, Record<string, string>> = {
  ru: {
    home: 'Главная',
    catalog: 'Каталог',
    favorites: 'Избранное',
    cart: 'Корзина',
    about: 'О нас',
    contacts: 'Контакты',
    addToCart: 'В корзину',
    removeFromCart: 'Убрать',
    inFavorites: 'В избранном',
    toFavorites: 'В избранное',
    language: 'RU',
    about_title: 'О нас',
    about_desc: 'LimeTech — современный магазин техники. Наша миссия — сделать технологию доступной и экологичной.',
    about_mission: 'Миссия: экологичность и доступность',
    about_goals: 'Цели: качество сервиса и выгодные цены',
    about_benefits: 'Преимущества: быстрая доставка, гарантия, поддержка 24/7',
    contacts_title: 'Контакты',
    contacts_name: 'Имя',
    contacts_email: 'Email',
    contacts_message: 'Сообщение',
    contacts_send: 'Отправить',
    address: 'г. Бишкек',
    email_value: 'klymori@gmail.com',
    phone_value: '+996 555 000 000',
    auth_title: 'Вход / Регистрация',
    login: 'Вход',
    register: 'Регистрация',
    password: 'Пароль',
    google_signin: 'Войти через Google',
  },
  en: {
    home: 'Home',
    catalog: 'Catalog',
    favorites: 'Favorites',
    cart: 'Cart',
    about: 'About',
    contacts: 'Contacts',
    addToCart: 'Add to cart',
    removeFromCart: 'Remove',
    inFavorites: 'In favorites',
    toFavorites: 'Add to favorites',
    language: 'EN',
    about_title: 'About us',
    about_desc: 'LimeTech is a modern tech store. Our mission is to make technology accessible and eco-friendly.',
    about_mission: 'Mission: eco-friendliness and accessibility',
    about_goals: 'Goals: service quality and fair prices',
    about_benefits: 'Benefits: fast delivery, warranty, 24/7 support',
    contacts_title: 'Contacts',
    contacts_name: 'Name',
    contacts_email: 'Email',
    contacts_message: 'Message',
    contacts_send: 'Send',
    address: 'Bishkek',
    email_value: 'klymori@gmail.com',
    phone_value: '+996 555 000 000',
    auth_title: 'Login / Register',
    login: 'Login',
    register: 'Register',
    password: 'Password',
    google_signin: 'Sign in with Google',
  },
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('ru')

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    toggle: () => setLocale((l) => (l === 'ru' ? 'en' : 'ru')),
    t: (key: string) => STRINGS[locale][key] ?? key,
  }), [locale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}


