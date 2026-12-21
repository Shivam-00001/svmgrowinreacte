import { useState } from 'react'
import { Link } from 'react-router-dom'

const social = [
  ['https://www.facebook.com/', 'fb.png', 'Facebook'],
  ['https://www.instagram.com/', 'insta.png', 'Instagram'],
  ['https://www.linkedin.com/', 'linkd.png', 'LinkedIn'],
  ['https://www.youtube.com/', 'yout.png', 'YouTube'],
  ['https://twitter.com/', 'x.png', 'Twitter'],
]

const links = [
  ['/#hero', 'Home'],
  ['/#services', 'Services'],
  ['/#portfolio', 'Portfolio'],
  ['/#about', 'About'],
  ['/blogs', 'Blogs'],
  ['/#contact', 'Contact'],
]

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <div className="logo">SVM<span style={{ color: 'rgb(165, 6, 228)' }}>Gro</span><span>Win</span></div>
          <nav className={menuOpen ? 'nav-links active' : 'nav-links'} onClick={() => setMenuOpen(false)}>
            {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
          <div className="nav-lg">
            <a href="https://wa.me/916383814585" target="_blank" rel="noreferrer">
              <img src="/wlogo.png" alt="WhatsApp" />
            </a>
            <Link to="/#contact" className="btn primary pop-blink" id="book-btn">Book Now</Link>
          </div>
          <div className="menu-toggle" onClick={() => setMenuOpen((open) => !open)}>☰</div>
        </div>
      </header>

      {children}

      <div className="social-floating">
        {social.map(([url, icon, name]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer" className="social-icon">
            <img src={`/assets/social_icons/${icon}`} alt={name} />
          </a>
        ))}
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <div>© 2025 <strong>SVM GroWin</strong>. All Rights Reserved.</div>
          <div className="foot-links">
            {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </div>
        </div>
      </footer>
    </>
  )
}
