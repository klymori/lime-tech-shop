import { useState } from 'react'
import { useI18n } from '../store/i18n'

export function AuthPage() {
    const { t } = useI18n()
    const [mode, setMode] = useState<'login' | 'register'>('login')
    return (
        <div className="page">
            <h1>{t('auth_title')}</h1>
            <div className="card" style={{ padding: 16, maxWidth: 420, margin: '0 auto', display: 'grid', gap: 12 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className={mode === 'login' ? 'btn' : 'btn outline'} onClick={() => setMode('login')}>{t('login')}</button>
                    <button className={mode === 'register' ? 'btn' : 'btn outline'} onClick={() => setMode('register')}>{t('register')}</button>
                </div>
                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'grid', gap: 10 }}>
                    <input required type="email" placeholder={t('contacts_email')} style={{ padding: 10, borderRadius: 10 }} />
                    <input required type="password" placeholder={t('password')} style={{ padding: 10, borderRadius: 10 }} />
                    {mode === 'register' && (
                        <input required type="text" placeholder={t('contacts_name')} style={{ padding: 10, borderRadius: 10 }} />
                    )}
                    <button className="btn" type="submit">{mode === 'login' ? t('login') : t('register')}</button>
                </form>
                <button className="btn outline" onClick={() => alert('Google OAuth: TODO')}>{t('google_signin')}</button>
            </div>
        </div>
    )
}


