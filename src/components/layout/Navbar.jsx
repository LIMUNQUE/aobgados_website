import { useState, useEffect } from 'react';
import { Scale, Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Inicio',       href: '#inicio' },
  { label: 'Quiénes Somos', href: '#nosotros' },
  { label: 'Áreas del Derecho', href: '#areas' },
  { label: 'Directorio',   href: '#directorio' },
  { label: 'Contacto',     href: '#contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <a className="navbar__logo" href="#inicio" onClick={(e) => handleNavClick(e, '#inicio')}>
          <Scale size={24} strokeWidth={1.5} className="navbar__logo-icon" />
          <span className="navbar__logo-text">
            <span className="navbar__logo-main">Abogados del Ecuador</span>
            <span className="navbar__logo-sub">Directorio de Profesionales</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#directorio"
          className="navbar__cta btn-primary"
          onClick={(e) => handleNavClick(e, '#directorio')}
        >
          Buscar Abogado
        </a>

        {/* Mobile toggle */}
        <button
          className="navbar__toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#directorio"
              className="mobile-cta"
              onClick={(e) => handleNavClick(e, '#directorio')}
            >
              Buscar Abogado
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
