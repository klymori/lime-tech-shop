import { FaInstagram, FaTelegramPlane, FaWhatsapp, FaGithub } from 'react-icons/fa'
import { useI18n } from '../store/i18n'

export function ContactsPage() {
    const { t } = useI18n()
    return (
        <div className="page">
            <h1>{t('contacts_title')}</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
                <form className="card" style={{ padding: 16, display: 'grid', gap: 12 }} onSubmit={(e) => e.preventDefault()}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        <input style={{ padding: 8, borderRadius: 10 }} required placeholder={t('contacts_name')} />
                        <input style={{ padding: 8, borderRadius: 10 }} required type="email" placeholder={t('contacts_email')} />
                    </div>
                    <textarea style={{ padding: 12, borderRadius: 10, minHeight: 140 }} placeholder={t('contacts_message')} />
                    <button className="btn" type="submit">{t('contacts_send')}</button>
                    {/* <div className="muted" style={{ fontSize: 14 }}>Email: {t('email_value')} • {t('address')} • +996 502 062 868</div> */}
                    {/* <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                        <a className="icon-link" href="#" aria-label="WhatsApp"><FaWhatsapp size={22} /></a>
                        <a className="icon-link" href="#" aria-label="Telegram"><FaTelegramPlane size={22} /></a>
                        <a className="icon-link" href="#" aria-label="Instagram"><FaInstagram size={22} /></a>
                        <a className="icon-link" href="#" aria-label="GitHub"><FaGithub size={22} /></a>
                    </div> */}
                </form>
                {/* <div>
                    <img style={{ width: '100%', maxWidth: 520, borderRadius: 12 }} src="https://images.unsplash.com/photo-1502920917128-1aa500764cec?q=80&w=1200&auto=format&fit=crop" alt="Карта" />
                </div> */}
            </div>
        </div>
    )
}



