import { useState } from 'react'
import './App.css'

const navLinks = [
  { label: 'Bosh sahifa', href: '#home' },
  { label: 'Menyu', href: '#menu' },
  { label: 'Biz haqimizda', href: '#about' },
  { label: 'Aloqa', href: '#contact' },
]

const menuItems = [
  {
    name: 'Espresso',
    desc: "To'yimli, boy ta'mli klassik qahva.",
    price: "18 000 so'm",
    tag: 'Klassik',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cappuccino',
    desc: "Iliq sut ko'pigi bilan muvozanatli ta'm.",
    price: "24 000 so'm",
    tag: 'Mashhur',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Latte',
    desc: 'Yumshoq sutli, sutli qahva ixlosmandlari uchun.',
    price: "26 000 so'm",
    tag: 'Yumshoq',
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Caramel Macchiato',
    desc: "Karamel notasi bilan shirin va xushbo'y.",
    price: "32 000 so'm",
    tag: 'Shirin',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Sovuq brew',
    desc: "12 soat damlangan, tetiklantiruvchi sovuq qahva.",
    price: "28 000 so'm",
    tag: 'Sovuq',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Kruassan',
    desc: "Yangi pishirilgan, sariyog'li qatlama shirinlik.",
    price: "22 000 so'm",
    tag: 'Shirinlik',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  },
]

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
    title: 'Yangi qovurilgan',
    text: "Har hafta eng sifatli donlardan qovuramiz va darhol yetkazamiz.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
      </svg>
    ),
    title: 'Mehr bilan tayyorlangan',
    text: "Har bir piyola — baristamizning ehtirosi va mahorati mahsuli.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l1-5h16l1 5" />
        <path d="M3 9a2 2 0 1 0 4 0 2 2 0 1 0 4 0 2 2 0 1 0 4 0 2 2 0 1 0 4 0" />
        <path d="M5 22V11.85" />
        <path d="M19 22V11.85" />
        <path d="M9 22v-6h6v6" />
        <path d="M4 22h16" />
      </svg>
    ),
    title: 'Shinam muhit',
    text: "Do'stlar bilan suhbat yoki yolg'iz ishlash uchun qulay joy.",
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <div className="app">
      <header className="site-header">
        <div className="container nav-bar">
          <a className="brand" href="#home" onClick={(e) => handleNav(e, '#home')}>
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <line x1="6" y1="2" x2="6" y2="4" />
                <line x1="10" y1="2" x2="10" y2="4" />
                <line x1="14" y1="2" x2="14" y2="4" />
              </svg>
            </span>
            <span className="brand-name">Bean <span className="brand-amp">&</span> Brew</span>
          </a>

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>

          <nav id="main-nav" className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleNav(e, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary nav-cta" href="#contact" onClick={(e) => handleNav(e, '#contact')}>
              Stol band qilish
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="section-label hero-label">
                <span className="label-line" aria-hidden="true" />
                2018 yildan beri
              </p>
              <h1 className="hero-title">
                Har tong <span className="hero-accent">mukammal</span> piyola.
              </h1>
              <p className="hero-lead">
                Bean & Brew — yangi qovurilgan donlar, mehr bilan tayyorlangan ichimliklar
                va sizni kutayotgan shinam burchak. Keling, kuningizni mazali boshlang.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#menu" onClick={(e) => handleNav(e, '#menu')}>
                  Menyuni ko'rish
                </a>
                <a className="btn btn-outline" href="#about" onClick={(e) => handleNav(e, '#about')}>
                  Biz haqimizda
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-num">100%</span>
                  <span className="stat-label">Arabica donlar</span>
                </div>
                <div className="stat">
                  <span className="stat-num">15+</span>
                  <span className="stat-label">Maxsus ichimlik</span>
                </div>
                <div className="stat">
                  <span className="stat-num">4.9</span>
                  <span className="stat-label">Mehmonlar bahosi</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-photo-frame">
                <img
                  className="hero-photo"
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
                  alt="Chiroyli bezatilgan latte va qahva donlari"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="hero-note">
                <p className="hero-note-title">Har kuni 08:00 — 22:00</p>
                <p className="hero-note-text">Toshkent, Amir Temur ko'chasi 12</p>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="section menu-section">
          <div className="container">
            <div className="section-head section-head-row">
              <div>
                <p className="section-label">Bizning menyu</p>
                <h2 className="section-title">Sevimli ta'mlaringiz</h2>
                <p className="section-lead">
                  Har bir ichimlik ehtiyotkorlik bilan, eng yaxshi masalliqlardan tayyorlanadi.
                </p>
              </div>
              <p className="menu-aside">Barchasi yangi tayyorlanadi</p>
            </div>

            <div className="menu-grid">
              {menuItems.map((item) => (
                <article className="menu-card" key={item.name}>
                  <div className="menu-card-media">
                    <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                    <span className="menu-tag">{item.tag}</span>
                  </div>
                  <div className="menu-card-body">
                    <div className="menu-card-top">
                      <h3 className="menu-name">{item.name}</h3>
                      <span className="menu-price">{item.price}</span>
                    </div>
                    <p className="menu-desc">{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container about-grid">
            <div className="about-media">
              <div className="about-photo-frame">
                <img
                  className="about-photo"
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80"
                  alt="Barista qahva tayyorlamoqda"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="about-badge">
                <span className="about-badge-num">6+</span>
                <span className="about-badge-text">yillik tajriba</span>
              </div>
            </div>

            <div className="about-copy">
              <p className="section-label">Biz haqimizda</p>
              <h2 className="section-title">Qahva — bu bizning san'atimiz</h2>
              <p className="about-text">
                Bean & Brew 2018-yilda oddiy orzu bilan boshlandi: shaharga chinakam
                yaxshi qahva olib kelish. Bugun biz mahalliy jamoaning sevimli maskaniga
                aylandik.
              </p>
              <p className="about-text">
                Biz har bir donni sinchiklab tanlaymiz, mayda partiyalarda qovuramiz va
                har bir piyolani g'amxo'rlik bilan tayyorlaymiz. Chunki yaxshi qahva
                faqat ichimlik emas — bu kayfiyat.
              </p>
              <a className="btn btn-primary about-cta" href="#contact" onClick={(e) => handleNav(e, '#contact')}>
                Bizni toping
              </a>
            </div>
          </div>
        </section>

        <section className="section features-section">
          <div className="container">
            <div className="section-head section-head-center">
              <p className="section-label">Nega biz</p>
              <h2 className="section-title">Nima uchun Bean & Brew?</h2>
            </div>
            <div className="features-grid">
              {features.map((f) => (
                <div className="feature-card" key={f.title}>
                  <div className="feature-icon">{f.icon}</div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-text">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="section-label">Aloqa</p>
              <h2 className="section-title">Tashrif buyuring</h2>
              <p className="section-lead contact-lead">
                Bir piyola qahva ustida tanishamiz. Sizni har kuni kutib qolamiz.
              </p>

              <ul className="contact-list">
                <li className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <p className="contact-label">Manzil</p>
                    <p className="contact-value">Toshkent, Amir Temur ko'chasi 12</p>
                  </div>
                </li>
                <li className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 3" />
                    </svg>
                  </span>
                  <div>
                    <p className="contact-label">Ish vaqti</p>
                    <p className="contact-value">Dushanba — Yakshanba: 08:00 — 22:00</p>
                  </div>
                </li>
                <li className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.11 4.14 2 2 0 0 1 3.09 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </span>
                  <div>
                    <p className="contact-label">Telefon</p>
                    <p className="contact-value">+998 90 123 45 67</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="contact-card">
              <p className="contact-card-kicker">Xabar qoldiring</p>
              <h3 className="contact-card-title">Stol band qiling</h3>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <label className="field">
                  <span>Ismingiz</span>
                  <input type="text" name="name" placeholder="Ismingizni kiriting" autoComplete="name" />
                </label>
                <label className="field">
                  <span>Telefon raqam</span>
                  <input type="tel" name="phone" placeholder="+998 90 000 00 00" autoComplete="tel" />
                </label>
                <label className="field">
                  <span>Xabar</span>
                  <textarea name="message" rows="4" placeholder="Qachon kelmoqchisiz?"></textarea>
                </label>
                <button type="submit" className="btn btn-primary form-submit">Yuborish</button>
                <p className="form-note">* Bu demo forma. Buyurtma uchun qo'ng'iroq qiling.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-brand-name">
              <span className="brand-mark brand-mark-sm" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                  <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                  <line x1="6" y1="2" x2="6" y2="4" />
                  <line x1="10" y1="2" x2="10" y2="4" />
                  <line x1="14" y1="2" x2="14" y2="4" />
                </svg>
              </span>
              <span className="brand-name">Bean <span className="brand-amp">&</span> Brew</span>
            </div>
            <p className="footer-tagline">Har piyolada iliqlik.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <p className="footer-heading">Sahifalar</p>
              <ul>
                <li><a href="#home" onClick={(e) => handleNav(e, '#home')}>Bosh sahifa</a></li>
                <li><a href="#menu" onClick={(e) => handleNav(e, '#menu')}>Menyu</a></li>
                <li><a href="#about" onClick={(e) => handleNav(e, '#about')}>Biz haqimizda</a></li>
                <li><a href="#contact" onClick={(e) => handleNav(e, '#contact')}>Aloqa</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-heading">Aloqa</p>
              <ul>
                <li>Amir Temur ko'chasi 12</li>
                <li>+998 90 123 45 67</li>
                <li>hello@beanbrew.uz</li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-heading">Ish vaqti</p>
              <ul>
                <li>Dush — Yak</li>
                <li>08:00 — 22:00</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Bean & Brew. Barcha huquqlar himoyalangan.</p>
          <p className="footer-note">Mehr bilan tayyorlandi.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
