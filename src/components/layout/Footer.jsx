import { Scale } from 'lucide-react';
import './Footer.css';

const AREAS_LINKS = [
  'Derecho Civil', 'Derecho Penal', 'Derecho Laboral', 'Derecho de Familia',
  'Derecho Comercial', 'Derecho Tributario', 'Propiedad Intelectual', 'Derecho Migratorio',
];

const NAV_LINKS = [
  { label: 'Inicio',            href: '#inicio' },
  { label: 'Quiénes Somos',    href: '#nosotros' },
  { label: 'Áreas del Derecho', href: '#areas' },
  { label: 'Directorio',       href: '#directorio' },
  { label: 'Contacto',         href: '#contacto' },
];

export default function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__top container">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <Scale size={28} strokeWidth={1.2} />
            <div>
              <p className="footer__logo-main">Abogados del Ecuador</p>
              <p className="footer__logo-sub">Directorio de Profesionales del Derecho</p>
            </div>
          </div>
          <p className="footer__brand-desc">
            Un espacio de encuentro entre personas que buscan asesoría legal
            y profesionales del derecho en Ecuador.
          </p>
          <blockquote className="footer__quote">
            "La justicia sin conocimiento es impotente.<br />
            El conocimiento sin acceso es inútil."
          </blockquote>
        </div>

        {/* Navigation */}
        <div className="footer__col">
          <h4 className="footer__col-title">Navegación</h4>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => scrollTo(e, l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas */}
        <div className="footer__col">
          <h4 className="footer__col-title">Áreas del Derecho</h4>
          <ul>
            {AREAS_LINKS.map((a) => (
              <li key={a}><a href="#areas" onClick={(e) => scrollTo(e, '#areas')}>{a}</a></li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="footer__col">
          <h4 className="footer__col-title">Información Legal</h4>
          <ul>
            <li><a href="#">Términos y Condiciones</a></li>
            <li><a href="#">Política de Privacidad</a></li>
            <li><a href="#">Aviso Legal</a></li>
            <li><a href="#">Registrar mi Perfil</a></li>
          </ul>
          <div className="footer__certs">
            <p>Verificamos credenciales en:</p>
            <span>✓ CENESCYT</span>
            <span>✓ Consejo de la Judicatura</span>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} Abogados del Ecuador. Todos los derechos reservados.
          </p>
          <p className="footer__disclaimer">
            * Este directorio es de carácter informativo. No garantizamos servicios ni ejercemos el derecho.
          </p>
        </div>
      </div>
    </footer>
  );
}
