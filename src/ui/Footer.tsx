import { FaInstagram, FaTelegramPlane, FaWhatsapp, FaGithub } from 'react-icons/fa'

export function Footer() {
    const year = new Date().getFullYear()
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid" style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', alignItems: 'start' }}>
                    <div>
                        <h4>LimeTech</h4>
                        <div className="muted">React • Redux • Router • Axios</div>
                    </div>
                    <div>
                        <h4>О нас</h4>
                        <ul className="muted" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li>Миссия и цели</li>
                            <li>Преимущества</li>
                            <li>Гарантия и поддержка</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Контакты</h4>
                        <div className="muted">Email: klymori@gmail.com</div>
                        <div className="muted">Адрес: г. Бишкек</div>
                        <div className="muted">Тел: +996 502 062 868</div>
                    </div>
                    <div>
                        <h4>Соцсети</h4>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <a className="icon-link" href="#" aria-label="WhatsApp"><FaWhatsapp size={22} /></a>
                            <a className="icon-link" href="#" aria-label="Telegram"><FaTelegramPlane size={22} /></a>
                            <a className="icon-link" href="#" aria-label="Instagram"><FaInstagram size={22} /></a>
                            <a className="icon-link" href="#" aria-label="GitHub"><FaGithub size={22} /></a>
                        </div>
                    </div>
                </div>
                <div className="footer-row" style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
                    <div>© {year} LimeTech Shop</div>
                    <div className="muted">Bishkek • 2025 / 2026</div>
                </div>
            </div>
        </footer>
    )
}



