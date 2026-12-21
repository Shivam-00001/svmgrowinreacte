import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function SubHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="logo">SVM<span style={{ color: 'rgb(165, 6, 228)' }}>Gro</span><span>Win</span></div>
        <nav className={menuOpen ? 'nav-links active' : 'nav-links'} onClick={() => setMenuOpen(false)}>
          <Link to="/#hero">Home</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#portfolio">Portfolio</Link>
          <Link to="/#about">About</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
        <div className="menu-toggle" onClick={() => setMenuOpen((open) => !open)}>☰</div>
      </div>
    </header>
  )
}
