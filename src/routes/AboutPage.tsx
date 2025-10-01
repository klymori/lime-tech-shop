import { useI18n } from '../store/i18n'

export function AboutPage() {
    const { t } = useI18n()
    return (
        <div className="page">
            <h1>{t('about_title')}</h1>
            <p>{t('about_desc')}</p>
            <div className="grid" style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
                <div className="card" style={{ padding: 16 }}>
                    <h3>Миссия</h3>
                    <p>{t('about_mission')}</p>
                </div>
                <div className="card" style={{ padding: 16 }}>
                    <h3>Цели</h3>
                    <p>{t('about_goals')}</p>
                </div>
                <div className="card" style={{ padding: 16 }}>
                    <h3>Преимущества</h3>
                    <p>{t('about_benefits')}</p>
                </div>
                <div className="card" style={{ padding: 16 }}>
                    <h3>Контакты</h3>
                    <p>Email: klymori@gmail.com<br/>Адрес: {t('address')}</p>
                </div>
            </div>
        </div>
    )
}



